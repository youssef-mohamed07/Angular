# 🏥 Medical Imaging System

A modern, AI-powered medical imaging platform built with Angular 18+ featuring advanced diagnostic capabilities and role-based dashboards.

![Angular](https://img.shields.io/badge/Angular-18.0-red?style=for-the-badge&logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

## ✨ Features

### 🎯 Core Functionality
- **AI-Powered Analysis**: Advanced image analysis with confidence scoring
- **Role-Based Access**: Separate dashboards for Patients, Doctors, and Admins
- **Real-Time Updates**: Live status tracking and notifications
- **Drag & Drop Upload**: Intuitive image upload with preview
- **Advanced Filtering**: Multi-criteria search and filtering system

### 👥 User Roles

#### 👤 Patient Dashboard
- View recent uploaded images
- Track AI analysis results
- Review diagnoses history
- Upload new medical images
- Access messaging system

#### 👨‍⚕️ Doctor Dashboard
- Review pending image analyses
- Verify AI diagnoses
- Manage patient cases
- Track verification status
- Submit professional diagnoses

#### 👨‍💼 Admin Dashboard
- Manage doctor verifications
- Monitor system activity
- View comprehensive logs
- Oversee platform operations
- User management

## 🎨 Design Features

- **Glass Morphism UI**: Modern glassmorphic design elements
- **Gradient Themes**: Beautiful gradient color schemes
- **Smooth Animations**: Fluid transitions and hover effects
- **Responsive Layout**: Mobile-first responsive design
- **Custom Scrollbars**: Styled scrollbars matching theme
- **Advanced Effects**: Shimmer, ripple, and 3D effects

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Angular CLI

### Installation

1. Clone the repository
```bash
git clone https://github.com/youssef-mohamed07/Angular.git
cd Angular
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
ng serve
```

4. Open browser and navigate to `http://localhost:4200/`

## 🛠️ Built With

- **Angular 18+**: Modern web framework
- **TypeScript**: Type-safe development
- **RxJS**: Reactive programming
- **Angular Router**: Client-side routing
- **Standalone Components**: Modern Angular architecture

## 📁 Project Structure

```
src/
├── app/
│   ├── components/        # Reusable UI components
│   │   └── navigation/    # Navigation bar
│   ├── pages/            # Application pages
│   │   ├── main/         # Dashboard page
│   │   ├── upload/       # Image upload page
│   │   └── images/       # Images gallery page
│   ├── models/           # TypeScript interfaces
│   │   ├── user.model.ts
│   │   ├── image.model.ts
│   │   ├── diagnosis.model.ts
│   │   └── system-log.model.ts
│   ├── services/         # Business logic services
│   │   ├── auth.service.ts
│   │   ├── ai.service.ts
│   │   ├── image.service.ts
│   │   ├── diagnosis.service.ts
│   │   └── admin.service.ts
│   └── app.routes.ts     # Application routes
└── styles.css            # Global styles
```

## 🎯 Key Technologies

- **Standalone Components**: Modern Angular component architecture
- **Reactive Forms**: Form handling with validation
- **Observable Patterns**: Reactive data management
- **Service Injection**: Dependency injection pattern
- **Route Guards**: Protected routes and navigation
- **Custom Pipes**: Data transformation utilities

## 🔧 Development

### Code Scaffolding

Generate a new component:
```bash
ng generate component component-name
```

Generate a new service:
```bash
ng generate service service-name
```

### Building for Production

Build the project:
```bash
ng build
```

Production build with optimization:
```bash
ng build --configuration production
```

## 📊 Features In Detail

### Image Upload System
- Drag and drop interface
- File type validation
- Image preview before upload
- Progress tracking
- Multiple format support (JPG, PNG, DICOM)

### AI Analysis Engine
- Automated diagnosis prediction
- Confidence scoring (0-100%)
- Real-time processing feedback
- Result visualization
- Historical tracking

### Dashboard Analytics
- Role-specific data views
- Recent activity tracking
- Status indicators
- Quick action buttons
- Comprehensive filtering

## 🎨 UI/UX Highlights

- **Modern Gradient Backgrounds**: Eye-catching color gradients
- **Glass Effect Cards**: Frosted glass design elements
- **Animated Transitions**: Smooth page and component transitions
- **Hover Effects**: Interactive 3D transformations
- **Progress Indicators**: Visual feedback for operations
- **Custom Badges**: Color-coded status indicators

## 🔒 Security Features

- Role-based access control
- Authentication service
- Protected routes
- User verification system
- Secure data handling

## 📱 Responsive Design

- Mobile-optimized layouts
- Tablet-friendly interfaces
- Desktop-enhanced experience
- Adaptive grid systems
- Touch-friendly controls

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Youssef Mohamed**
- GitHub: [@youssef-mohamed07](https://github.com/youssef-mohamed07)

## 🙏 Acknowledgments

- Angular Team for the amazing framework
- Open source community
- Medical professionals for domain insights

## 📞 Support

For support, email or create an issue in the GitHub repository.

---

**Made with ❤️ using Angular**
