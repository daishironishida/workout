-- workouts
create table workouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  date date not null,
  duration_minutes integer,
  notes text,
  created_at timestamptz default now()
);

-- exercises (種目)
create table exercises (
  id uuid primary key default gen_random_uuid(),
  workout_id uuid references workouts on delete cascade not null,
  name text not null,
  "order" integer not null default 0
);

-- sets (セット)
create table sets (
  id uuid primary key default gen_random_uuid(),
  exercise_id uuid references exercises on delete cascade not null,
  weight_kg numeric(5,2),
  reps integer not null,
  "order" integer not null default 0
);

-- weight logs (体重)
create table weight_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  weight_kg numeric(5,2) not null,
  recorded_at timestamptz not null default now()
);

-- nutrition logs (食事)
create table nutrition_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users not null,
  name text not null,
  protein_g numeric(6,2) not null default 0,
  fat_g numeric(6,2) not null default 0,
  carbs_g numeric(6,2) not null default 0,
  calories numeric(7,2),
  image_url text,
  logged_at timestamptz not null default now()
);

-- RLS
alter table workouts enable row level security;
alter table exercises enable row level security;
alter table sets enable row level security;
alter table weight_logs enable row level security;
alter table nutrition_logs enable row level security;

create policy "users can manage own workouts" on workouts for all using (auth.uid() = user_id);
create policy "users can manage exercises via workout" on exercises for all
  using (exists (select 1 from workouts w where w.id = workout_id and w.user_id = auth.uid()));
create policy "users can manage sets via exercise" on sets for all
  using (exists (
    select 1 from exercises e
    join workouts w on w.id = e.workout_id
    where e.id = exercise_id and w.user_id = auth.uid()
  ));
create policy "users can manage own weight logs" on weight_logs for all using (auth.uid() = user_id);
create policy "users can manage own nutrition logs" on nutrition_logs for all using (auth.uid() = user_id);
