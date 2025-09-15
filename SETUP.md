# Newton International School - Student Management System

A comprehensive student management system with role-based authentication, grade tracking, and administrative controls.

## Features

### 🔐 Authentication & Authorization
- **Student Registration/Login**: Students can register and access their academic dashboard
- **Teacher Portal**: Teachers can manage grades and view student progress
- **Admin Panel**: Complete system administration and user management
- **Role-based Access Control**: Secure access based on user roles

### 📊 Student Dashboard
- View personal academic progress
- Track grades across all subjects
- Monitor GPA and performance metrics
- Access subject information and teacher details

### 👨‍🏫 Teacher Dashboard
- Add and manage student grades
- View all students in their subjects
- Track grade statistics and averages
- Manage assignments and categories

### ⚙️ Admin Dashboard
- Manage all users (students, teachers, admins)
- Create and manage subjects
- View system-wide statistics
- Control user access and permissions

### 📈 Grade Management
- Comprehensive grade tracking system
- Support for different assignment types (homework, quizzes, exams, projects)
- Semester and year-based organization
- Grade analytics and reporting

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: JWT-based authentication
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Headless UI, Heroicons

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd newton
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env.local
   ```
   
   Edit `.env.local` and add your configuration:
   ```env
   DATABASE_URL="file:./dev.db"
   JWT_SECRET="your-super-secret-jwt-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-nextauth-secret-here"
   ```

4. **Initialize the database**
   ```bash
   npx prisma generate
   npx prisma db push
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

## Database Schema

The system uses the following main entities:

- **Users**: Base user accounts with authentication
- **Students**: Student-specific information and profiles
- **Teachers**: Teacher profiles and subject assignments
- **Admins**: Administrative user profiles
- **Subjects**: Course/subject information
- **Enrollments**: Student-subject relationships
- **Grades**: Individual grade records
- **Announcements**: System-wide announcements

## User Roles

### Student
- View personal grades and academic progress
- Access subject information
- Track performance metrics

### Teacher
- Add and manage student grades
- View students in their subjects
- Access grade analytics

### Admin
- Manage all users and their permissions
- Create and manage subjects
- View system-wide statistics
- Control user access

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Grades
- `GET /api/grades` - Get grades (with filters)
- `POST /api/grades` - Create new grade
- `PUT /api/grades/[id]` - Update grade
- `DELETE /api/grades/[id]` - Delete grade

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student

### Subjects
- `GET /api/subjects` - Get all subjects
- `POST /api/subjects` - Create new subject
- `DELETE /api/subjects/[id]` - Delete subject

### Admin
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/[id]` - Update user
- `DELETE /api/admin/users/[id]` - Delete user

## Usage

### Getting Started

1. **Register as an Admin** (first user)
   - Go to `/auth`
   - Select "Admin" role
   - Fill in admin details
   - Complete registration

2. **Create Subjects**
   - Login as admin
   - Go to Subjects tab
   - Add subjects with codes and grade levels

3. **Register Teachers**
   - Teachers can self-register or be created by admin
   - Assign subjects to teachers

4. **Register Students**
   - Students can self-register or be created by admin
   - Students are automatically enrolled in appropriate subjects

5. **Manage Grades**
   - Teachers can add grades for their students
   - Students can view their grades and progress

### Grade Categories

The system supports various grade categories:
- **Homework**: Regular assignments
- **Quiz**: Short assessments
- **Exam**: Major examinations
- **Project**: Long-term projects
- **Participation**: Class participation

### Grade Scale

- Grades are stored as points out of maximum points
- Percentage is calculated automatically
- Letter grades are assigned based on percentage:
  - A: 90-100%
  - B: 80-89%
  - C: 70-79%
  - D: 60-69%
  - F: Below 60%

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt for password security
- **Role-based Access**: Different permissions for different user types
- **Input Validation**: Zod schema validation for all inputs
- **SQL Injection Protection**: Prisma ORM prevents SQL injection

## Development

### Project Structure

```
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # Dashboard pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── auth/              # Authentication components
│   ├── dashboard/         # Dashboard components
│   └── ...
├── lib/                   # Utility libraries
│   ├── auth.ts           # Authentication utilities
│   ├── auth-context.tsx  # Auth context provider
│   └── prisma.ts         # Database client
├── prisma/               # Database schema
│   └── schema.prisma     # Prisma schema
└── ...
```

### Adding New Features

1. **Database Changes**: Update `prisma/schema.prisma`
2. **API Routes**: Add new routes in `app/api/`
3. **Components**: Create components in `components/`
4. **Pages**: Add pages in `app/`

### Database Migrations

```bash
# Generate migration
npx prisma migrate dev --name your-migration-name

# Apply migrations
npx prisma migrate deploy

# Reset database
npx prisma migrate reset
```

## Deployment

### Environment Variables

Make sure to set these environment variables in production:

```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="your-production-jwt-secret"
NEXTAUTH_URL="https://your-domain.com"
NEXTAUTH_SECRET="your-production-nextauth-secret"
```

### Build and Deploy

```bash
# Build the application
npm run build

# Start production server
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Newton International School** - Excellence in Education Since 1998
