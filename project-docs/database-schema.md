# 🗂️ Acne AI App – Database Schema

---

## 1. Core Table Structures

### 🧑 `user` Table
Stores registered user accounts and authentication details.

```sql
create table user (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null check (email ~* '^.+@.+\..+$'),
  password_hash text not null,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);
comment on table user is 'Stores encrypted user credentials and metadata';

-- Row-Level Security
alter table user enable row level security;
create policy "Users manage their data"
on user for all using (id = auth.uid());
```

---

### 🧬 `profile` Table
Stores skin profiles linked to users.

```sql
create table profile (
  id serial primary key,
  user_id uuid references user(id) on delete cascade not null,
  skin_type varchar(20) check (skin_type in ('oily', 'dry', 'combination', 'sensitive')),
  concerns text[] default '{}'::text[],
  known_allergens text[] default '{}'::text[],
  created_at timestamptz default now() not null
);
comment on table profile is 'Skin profiles with user-specific attributes';
```

---

### 📷 `scan` Table
Stores facial scan results and AI analysis.

```sql
create table scan (
  id serial primary key,
  user_id uuid references user(id) on delete cascade not null,
  image_url text not null,
  heatmap jsonb not null,
  severity_score smallint check (severity_score between 1 and 10),
  created_at timestamptz default now() not null
);
comment on table scan is 'Facial scan metadata and AI analysis results';
```

---

### 🧴 `product` Table
Pre-populated skincare product database.

```sql
create table product (
  id serial primary key,
  name varchar(100) not null,
  brand varchar(50) not null,
  ingredients text[] not null,
  barcode varchar(20) unique,
  is_approved boolean default false,
  created_at timestamptz default now() not null
);
comment on table product is 'Skincare products with ingredient data';
```

---

### 📓 `routine_log` Table
Tracks user-logged routines and diet entries.

```sql
create table routine_log (
  id serial primary key,
  user_id uuid references user(id) on delete cascade not null,
  product_id integer references product(id) on delete set null,
  food_item varchar(100),
  logged_at timestamptz default now() not null,
  breakout_severity smallint check (breakout_severity between 0 and 5)
);
comment on table routine_log is 'User-logged skincare/diet entries and outcomes';
```

---

## 2. Relationship Model (ERD)

```plaintext
user        ||--o{ profile       : 1-to-1
user        ||--o{ scan          : 1-to-many
user        ||--o{ routine_log   : 1-to-many
routine_log }o--|| product       : optional many-to-1
product     }o--o{ ingredient    : many-to-many via product_ingredient
```

### 🧪 `ingredient` Table

```sql
create table ingredient (
  id serial primary key,
  name varchar(50) not null,
  comedogenic_rating smallint
);
```

### 🔗 `product_ingredient` Join Table

```sql
create table product_ingredient (
  product_id integer references product(id) on delete cascade,
  ingredient_id integer references ingredient(id) on delete cascade,
  concentration varchar(20),
  primary key (product_id, ingredient_id)
);
```

---

## 3. Indexing Strategy

```sql
-- User lookups
create index idx_profile_user on profile(user_id);
create index idx_scan_user on scan(user_id);
create index idx_routine_user on routine_log(user_id);

-- Product search
create index idx_product_name on product using gin(name gin_trgm_ops);
create index idx_product_ingredients on product using gin(ingredients);

-- Scan history queries
create index idx_scan_created on scan(created_at desc);
```

---

## 4. Client-Side State Interfaces

### TypeScript Interfaces

```ts
interface User {
  id: string;
  email: string;
  profile: Profile | null;
}

interface Profile {
  skinType: 'oily' | 'dry' | 'combination' | 'sensitive';
  concerns: string[];
  allergens: string[];
}

interface Scan {
  id: number;
  heatmap: { [zone: string]: number };
  severityScore: number;
  createdAt: string;
}

interface Product {
  id: number;
  name: string;
  brand: string;
  ingredients: string[];
  isApproved: boolean;
}

interface RoutineLog {
  id: number;
  productId?: number;
  foodItem?: string;
  breakoutSeverity?: number;
  loggedAt: string;
}
```

### Redux Example

```ts
const scanSlice = createSlice({
  name: 'scans',
  initialState: {
    current: null as Scan | null,
    history: [] as Scan[],
    status: 'idle'
  },
  reducers: {
    scanProcessed: (state, action: PayloadAction<Scan>) => {
      state.current = action.payload;
      state.history.unshift(action.payload);
    }
  }
});
```

---

## 5. Conventions & Patterns

### Naming
- Tables: Singular (`scan`, not `scans`)
- Columns: `snake_case` (`severity_score`)

### Security
- All tables use RLS (Row-Level Security)
- Ownership enforced via policies
- Sensitive fields (e.g. `password_hash`) excluded from frontend access

### Data Integrity
- Flexible array columns for `concerns`, `ingredients`, `allergens`
- Strong FK constraints with `ON DELETE CASCADE`

### Performance
- GIN indexes for arrays and JSONB fields
- DESC indexes for fast scan timeline rendering
