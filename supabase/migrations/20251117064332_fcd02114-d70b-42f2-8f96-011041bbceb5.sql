-- Create enum for user roles
CREATE TYPE public.app_role AS ENUM ('student', 'psychologist', 'admin');

-- Create user_roles table
CREATE TABLE public.user_roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role app_role NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  UNIQUE (user_id, role)
);

-- Enable RLS on user_roles
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- Create security definer function to check roles
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- Create profiles table
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create student_data table for additional student information
CREATE TABLE public.student_data (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
  age INTEGER,
  grade INTEGER,
  class TEXT,
  risk_level TEXT CHECK (risk_level IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  last_survey_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.student_data ENABLE ROW LEVEL SECURITY;

-- Create survey_responses table
CREATE TABLE public.survey_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  survey_id TEXT NOT NULL,
  answers JSONB NOT NULL,
  phq9_score INTEGER,
  gad7_score INTEGER,
  burnout_score INTEGER,
  overall_risk TEXT CHECK (overall_risk IN ('LOW', 'MEDIUM', 'HIGH', 'CRITICAL')),
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.survey_responses ENABLE ROW LEVEL SECURITY;

-- Create chat_messages table
CREATE TABLE public.chat_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  is_crisis BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.chat_messages ENABLE ROW LEVEL SECURITY;

-- Create psychologist_notes table
CREATE TABLE public.psychologist_notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  psychologist_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.psychologist_notes ENABLE ROW LEVEL SECURITY;

-- Create alerts table
CREATE TABLE public.alerts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('crisis', 'high_risk', 'survey_overdue')),
  message TEXT NOT NULL,
  resolved BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE public.alerts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for user_roles
CREATE POLICY "Users can view their own roles"
  ON public.user_roles FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all roles"
  ON public.user_roles FOR SELECT
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can insert roles"
  ON public.user_roles FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete roles"
  ON public.user_roles FOR DELETE
  USING (public.has_role(auth.uid(), 'admin'));

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
  ON public.profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- RLS Policies for student_data
CREATE POLICY "Students can view their own data"
  ON public.student_data FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Psychologists can view all student data"
  ON public.student_data FOR SELECT
  USING (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Students can update their own data"
  ON public.student_data FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Psychologists can update student data"
  ON public.student_data FOR UPDATE
  USING (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

-- RLS Policies for survey_responses
CREATE POLICY "Users can view their own survey responses"
  ON public.survey_responses FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Psychologists can view all survey responses"
  ON public.survey_responses FOR SELECT
  USING (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Users can insert their own survey responses"
  ON public.survey_responses FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for chat_messages
CREATE POLICY "Users can view their own chat messages"
  ON public.chat_messages FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Psychologists can view crisis messages"
  ON public.chat_messages FOR SELECT
  USING ((public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin')) AND is_crisis = true);

CREATE POLICY "Users can insert their own chat messages"
  ON public.chat_messages FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- RLS Policies for psychologist_notes
CREATE POLICY "Psychologists can view their own notes"
  ON public.psychologist_notes FOR SELECT
  USING (auth.uid() = psychologist_id OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Students can view notes about them"
  ON public.psychologist_notes FOR SELECT
  USING (auth.uid() = student_id);

CREATE POLICY "Psychologists can insert notes"
  ON public.psychologist_notes FOR INSERT
  WITH CHECK (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Psychologists can update their own notes"
  ON public.psychologist_notes FOR UPDATE
  USING (auth.uid() = psychologist_id OR public.has_role(auth.uid(), 'admin'));

-- RLS Policies for alerts
CREATE POLICY "Psychologists can view all alerts"
  ON public.alerts FOR SELECT
  USING (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Students can view their own alerts"
  ON public.alerts FOR SELECT
  USING (auth.uid() = student_id);

CREATE POLICY "System can create alerts"
  ON public.alerts FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Psychologists can update alerts"
  ON public.alerts FOR UPDATE
  USING (public.has_role(auth.uid(), 'psychologist') OR public.has_role(auth.uid(), 'admin'));

-- Trigger function to update updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_student_data_updated_at
  BEFORE UPDATE ON public.student_data
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'User'));
  
  -- Default role is student
  INSERT INTO public.user_roles (user_id, role)
  VALUES (NEW.id, 'student');
  
  -- Create student_data entry
  INSERT INTO public.student_data (user_id)
  VALUES (NEW.id);
  
  RETURN NEW;
END;
$$;

-- Trigger for new user signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();