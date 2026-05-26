# 🎵 Music Academy Enrollment Application

A modern, interactive web application for students to enroll in the Music Academy. This multi-step enrollment system collects personal information, health details, and musical preferences to assign students to appropriate instructors and training programs.

## 📋 Table of Contents

- [Features](#features)
- [Project Structure](#project-structure)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Form Validation](#form-validation)
- [File Descriptions](#file-descriptions)
- [Data Storage](#data-storage)
- [Responsive Design](#responsive-design)
- [Contributing](#contributing)

## ✨ Features

- **Multi-Step Enrollment Process** - Intuitive 3-step form workflow
- **Personal Information Collection** - Captures student and guardian details
- **Health & Session Preferences** - Records medical conditions and training mode preferences
- **Musical Path Selection** - Choose from 6 different instruments with experienced tutors
- **Smart Form Validation** - Real-time validation with user-friendly error messages
- **Age-Based Guardian Form** - Automatically shows guardian information form for students under 18
- **Dynamic Tutor Assignment** - Different tutors available for each instrument
- **Data Confirmation Modal** - Review all enrolled information before submission
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Beautiful UI** - Modern gradient backgrounds with smooth transitions using Tailwind CSS

## 📁 Project Structure

```
Music_project/
├── index.html                 # Landing page with enrollment call-to-action
├── index.js                   # (Optional) Landing page scripts
├── personal_info.html         # Step 1: Personal information form
├── personal_info.js           # Personal information validation & storage
├── health_session.html        # Step 2: Health and session preferences form
├── health_session.js          # Health form validation & navigation
├── carrer.html               # Step 3: Career path and instrument selection
├── carrer.js                 # Tutor assignment and confirmation modal
├── images/                    # Directory for project images
│   └── logo.jpg              # Music Academy logo
└── README.md                  # This file
```

## 🛠 Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6+)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (via CDN)
- **Typography**: [Google Fonts](https://fonts.google.com/) - Playfair Display
- **Storage**: Browser LocalStorage API
- **Responsiveness**: Mobile-first responsive design

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for CDN resources)

### Installation



## 📝 How It Works

### Enrollment Flow

```
Landing Page (index.html)
        ↓
Personal Info Form (personal_info.html)
        ↓
Health & Session Form (health_session.html)
        ↓
Career Path Selection (carrer.html)
        ↓
Confirmation Modal
```

### Step 1: Personal Information
Students provide:
- First Name and Last Name
- Email Address
- Phone Number
- Gender
- Date of Birth
- **For minors (under 18):**
  - Guardian Name
  - Guardian Phone
  - Relationship to Guardian
  - City

All data is validated and stored in `localStorage` under the key `"personalStep"`.

## Health & Session Preferences
Students select:
- Medical Conditions (Yes/No with optional details)
- Preferred Training Duration (3 months, 6 months, or 1 year)
- Session Mode (Physical, Online, or Hybrid)

Data is stored in `localStorage` under the key `"userApplication"`.

## Career Path & Tutor Assignment
Students choose:
- Experience Level (Novice, Beginner, Intermediate)
- Musical Instrument:
  - 🎹 Piano
  - 🎸 Guitar
  - 🥁 Drums
  - 🎙️ Vocals
  - 🎻 Violin
  - 🎷 Saxophone
- Training Duration/Cost Package
- Assigned Tutor (specific to chosen instrument)

Final confirmation modal displays all collected information.

## ✅ Form Validation

### Validation Rules

#### Personal Information Form

 Last Name  Required, non-empty 
 Last Name  Required, non-empty 
 Last Name  Required, non-empty 
 First Name  Required, non-empty 
 Email  Required, valid email format (regex validation) 
 Phone  Required, non-empty 
 Gender  Must be selected 
 Date of Birth  Required, valid date 
 Guardian Info*  Required if under 18 

#### Health & Session Form

 Medical Condition  Must select Yes or No 
 Medical Details*  Required if Yes is selected 
 Duration  Must select one option 
 Session Mode  Must select one option 

#### Career Path Form

 Experience Level  Must select one option 
 Musical Instrument  Must select one option 
 Tutor  Required based on instrument 
 Training Duration  Must select one option 

**Visual Feedback:**
- ✅ Green border: Valid field
- ❌ Red border: Invalid/required field
- Error messages appear below each field

## 📄 File Descriptions

### index.html
**Purpose:** Landing page with hero section and enrollment CTA

**Key Features:**
- Eye-catching gradient background
- Centered logo and title
- "Enroll Now" button linking to personal information form
- Responsive design

### personal_info.html & personal_info.js
**Purpose:** Collect student personal information

**HTML Features:**
- 2-column responsive grid layout
- Input validation with error messages
- Conditional guardian information section
- Professional form styling with Tailwind CSS

**JavaScript Features:**
- Email regex validation
- Age calculation from date of birth
- Conditional guardian form display for minors
- Form field validation with error handling
- Data persistence using localStorage
- Navigation to next step on successful validation

### health_session.html & health_session.js
**Purpose:** Collect health information and session preferences

**HTML Features:**
- Radio button groups for medical status
- Conditional textarea for medical details
- Duration and session mode selection
- Next button for navigation

**JavaScript Features:**
- Conditional form field visibility
- Medical condition validation
- Duration and session mode validation
- Data merging with existing localStorage data
- Form completion and navigation

### carrer.html & carrer.js
**Purpose:** Musical path selection and tutor assignment

**HTML Features:**
- Experience level dropdown
- Instrument selection dropdown
- Dynamic tutor containers (one per instrument)
- Training cost/duration options
- Tutors per instrument:
  - **Piano:** Mr Edwards Onuche, Mr Liberty Freeman, Miss Joy Bello
  - **Guitar:** Mr Andrew Ayo, Miss Williams James, Mr Kelvin Barnes
  - **Drums:** Master Theophilus, Master Sam Kings, Miss Amaka Praise
  - **Vocals:** Mr Williams Edoh, Mrs Blessing Odoh, Miss Ann Uju
  - **Violin:** Miss Mary Steven, Mr Peter Edoh, Mr John Jerry
  - **Saxophone:** (Additional tutors listed in form)

**JavaScript Features:**
- Dynamic tutor container display/hiding
- Instrument change event listener
- Comprehensive form validation
- Data retrieval from previous steps
- Age calculation from stored date of birth
- Modal population with user data
- Final confirmation display

## 💾 Data Storage

### LocalStorage Structure

**Key:** `"personalStep"`
```javascript
{
  firstName: "John",
  lastName: "Doe",
  email: "john@example.com",
  age: "2008-05-15",          // Date of birth
  gender: "male",
  city: "Lagos",
  guardianName: "Jane Doe"    // Only if under 18
}
```

**Key:** `"userApplication"`
```javascript
{
  medicalStatus: "no",
  medicalDetails: "",
  duration: "choose",
  session: "mode"
}
```

## 📱 Responsive Design

The application uses Tailwind CSS breakpoints for responsive design:

- **Mobile**: Default styles (< 768px)
- **Tablet**: `md:` prefix (≥ 768px) - 2-column grids
- **Desktop**: Full width optimization

**Responsive Elements:**
- Grid layouts (`grid md:grid-cols-2`)
- Responsive text sizes (`text-6xl md:text-7xl`)
- Mobile-friendly spacing and padding
- Touch-friendly input fields and buttons

## 🎨 Styling

### Color Scheme
- **Primary**: Gold (`#D4AF37`) - Logo and CTA buttons
- **Secondary**: Purple (`#615EA8`, `#8B5CF6`) - Headers and accents
- **Background**: Dark gradient (`from-black via-purple-900 to-black`)
- **Error**: Red (`#EF4444`)
- **Success**: Green (`#22C55E`)

### Typography
- **Display Font**: Playfair Display (headings)
- **Body Font**: System fonts with Tailwind defaults
- **Monospace**: For secondary text elements

## 🔧 Browser Compatibility

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 📚 Dependencies

All dependencies are loaded via CDN:

1. **Tailwind CSS**: `https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4`
2. **Google Fonts**: `https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700`

No npm installation or build process required!

## 🚀 Deployment

### Static Hosting Options
1. **GitHub Pages** - Free hosting for static sites
2. **Netlify** - Drag & drop deployment
3. **Vercel** - Optimized for web apps
4. **Firebase Hosting** - Google's hosting solution

### Steps to Deploy to GitHub Pages:
```bash
# Create a GitHub repository
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main

# Enable GitHub Pages in repository settings
# Set source to 'main' branch
```

## 🐛 Known Limitations

- Data stored in localStorage is browser-specific (cleared when browser data is cleared)
- No backend validation (client-side only)
- No database for long-term data persistence
- No email confirmation or application status tracking

## 🔐 Privacy & Security

- All data is stored locally in the browser
- No data is sent to external servers (client-side only)
- Consider adding backend integration for production use
- Implement proper security measures before handling sensitive data

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Future Enhancements

- [ ] Backend API integration for data persistence
- [ ] Email verification and confirmation
- [ ] Payment processing for training fees
- [ ] Student dashboard and progress tracking
- [ ] Email notifications for enrollment confirmation
- [ ] Admin dashboard for tutor and student management
- [ ] User authentication system
- [ ] Schedule management for lessons
- [ ] Performance tracking and reporting
- [ ] Feedback and rating system

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💼 Author

Created as part of JavaScript Class - Music Academy Enrollment System

## 📞 Support

For issues or questions, please:
- Check the form validation rules
- Clear browser localStorage and try again
- Check browser console for any JavaScript errors
- Ensure all required fields are filled correctly

---

**Made with ❤️ for Music Lovers** 🎵
