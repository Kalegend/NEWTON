# 🚀 Quick Start Guide

Get the Newton International School Student Management System up and running in minutes!

## ⚡ One-Command Setup

```bash
npm run setup
```

This will:
- Install all dependencies
- Set up the database
- Create sample data
- Initialize the system

## 🎯 Quick Test

After setup, you can test the system with these sample accounts:

### 👨‍💼 Admin Account
- **Email**: `admin@newton-school.ma`
- **Password**: `admin123`
- **Access**: Full system administration

### 👨‍🏫 Teacher Account
- **Email**: `teacher@newton-school.ma`
- **Password**: `teacher123`
- **Access**: Grade management and student tracking

### 👨‍🎓 Student Account
- **Email**: `student@newton-school.ma`
- **Password**: `student123`
- **Access**: Personal academic dashboard

## 🌐 Access the System

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** and go to: `http://localhost:3000`

3. **Click "Login"** in the top navigation

4. **Use one of the sample accounts** above to test different user roles

## 🎮 Try These Features

### As a Student:
- View your grades and academic progress
- Check your GPA and performance metrics
- Browse your subjects and teacher information

### As a Teacher:
- Add grades for students
- View all students in your subjects
- Track grade statistics and averages
- Manage different assignment types

### As an Admin:
- Manage all users (students, teachers, admins)
- Create and manage subjects
- View system-wide statistics
- Control user access and permissions

## 🔧 Manual Setup (if needed)

If the one-command setup doesn't work:

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp env.example .env.local
   ```

3. **Initialize database**:
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:init
   ```

4. **Start the server**:
   ```bash
   npm run dev
   ```

## 📚 Next Steps

1. **Create your own admin account** by registering at `/auth`
2. **Add more subjects** in the admin dashboard
3. **Register teachers and students** for your school
4. **Start managing grades** and academic progress

## 🆘 Need Help?

- Check the full [SETUP.md](./SETUP.md) for detailed instructions
- Review the [API documentation](./SETUP.md#api-endpoints) for technical details
- Contact the development team for support

---

**Happy Learning! 🎓**
