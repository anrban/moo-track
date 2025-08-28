-- Create profiles table for farmer information
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users ON DELETE CASCADE,
  farm_name TEXT,
  farmer_name TEXT,
  email TEXT,
  phone TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  PRIMARY KEY (id)
);

-- Enable RLS on profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for profiles
CREATE POLICY "Users can view their own profile"
  ON public.profiles
  FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.profiles
  FOR UPDATE
  USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile"
  ON public.profiles
  FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Create cattle table with user ownership
CREATE TABLE public.cattle (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  tag_number TEXT NOT NULL,
  breed TEXT NOT NULL,
  birth_date DATE NOT NULL,
  gender TEXT CHECK (gender IN ('male', 'female')) NOT NULL,
  health_status TEXT CHECK (health_status IN ('healthy', 'sick', 'needs-attention')) DEFAULT 'healthy',
  last_checkup DATE NOT NULL,
  notes TEXT,
  is_pregnant BOOLEAN DEFAULT FALSE,
  expected_calving_date DATE,
  pregnancy_notes TEXT,
  adoption_status TEXT CHECK (adoption_status IN ('available', 'adopted', 'not-available')) DEFAULT 'available',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, tag_number)
);

-- Enable RLS on cattle
ALTER TABLE public.cattle ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for cattle
CREATE POLICY "Users can view their own cattle"
  ON public.cattle
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own cattle"
  ON public.cattle
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own cattle"
  ON public.cattle
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own cattle"
  ON public.cattle
  FOR DELETE
  USING (auth.uid() = user_id);

-- Create vaccinations table
CREATE TABLE public.vaccinations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  cattle_id UUID REFERENCES public.cattle(id) ON DELETE CASCADE NOT NULL,
  name TEXT NOT NULL,
  date_administered DATE NOT NULL,
  next_due DATE NOT NULL,
  veterinarian TEXT,
  notes TEXT,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on vaccinations
ALTER TABLE public.vaccinations ENABLE ROW LEVEL SECURITY;

-- Create RLS policies for vaccinations
CREATE POLICY "Users can view their own vaccinations"
  ON public.vaccinations
  FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own vaccinations"
  ON public.vaccinations
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own vaccinations"
  ON public.vaccinations
  FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own vaccinations"
  ON public.vaccinations
  FOR DELETE
  USING (auth.uid() = user_id);

-- Function to handle new user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, farmer_name, email)
  VALUES (
    NEW.id,
    NEW.raw_user_meta_data->>'full_name',
    NEW.email
  );
  RETURN NEW;
END;
$$;

-- Trigger for new user creation
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Add triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_cattle_updated_at
  BEFORE UPDATE ON public.cattle
  FOR EACH ROW
  EXECUTE FUNCTION public.update_updated_at_column();