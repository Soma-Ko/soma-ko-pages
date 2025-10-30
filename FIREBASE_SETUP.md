# Firebase Setup Guide for Soma Ko Applications

## Prerequisites
1. A Google account
2. Access to the Firebase Console

## Step 1: Create Firebase Project

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or "Add project"
3. Enter project name: `soma-ko-applications`
4. Choose whether to enable Google Analytics (recommended)
5. Click "Create project"

## Step 2: Enable Firestore Database

1. In your Firebase project, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development) or "Start in production mode"
4. Select a location for your database (choose closest to your users)
5. Click "Done"

## Step 3: Get Firebase Configuration

1. In your Firebase project, click the gear icon and select "Project settings"
2. Scroll down to "Your apps" section
3. Click the web icon (`</>`) to add a web app
4. Register your app with name: `Soma Ko Website`
5. Copy the Firebase configuration object

## Step 4: Update Firebase Configuration

1. Open `firebase-config.js`
2. Replace the placeholder config with your actual Firebase configuration:

```javascript
const firebaseConfig = {
  apiKey: "your-actual-api-key",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "your-sender-id",
  appId: "your-app-id",
  measurementId: "your-measurement-id"
};
```

## Step 5: Set up Firestore Security Rules

In Firestore, go to "Rules" and update them:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow write access to application collections
    match /{collection}/{document} {
      allow write: if collection in ['driver-applications', 'restaurant-applications', 'partner-applications', 'contact-submissions', 'advertising-inquiries'];
      allow read: if false; // Disable read access for security
    }
  }
}
```

## Step 6: Test the Integration

1. Open your website
2. Fill out any application form
3. Check the Firestore console to see if data is being saved

## Database Collections

The following collections will be created automatically:

### 1. `driver-applications`
- Driver registration forms
- Contains: personal info, documents, vehicle details, etc.

### 2. `restaurant-applications`
- Restaurant registration forms
- Contains: business info, menu details, contact info, etc.

### 3. `partner-applications`
- Business partnership forms
- Contains: company info, partnership type, proposal details, etc.

### 4. `contact-submissions`
- General contact form submissions
- Contains: name, email, message, subject, etc.

### 5. `advertising-inquiries`
- Advertising campaign inquiries
- Contains: company info, budget, campaign goals, etc.

## Data Structure Example

Each document will include:
```javascript
{
  // Form data fields...
  submittedAt: timestamp,
  status: 'pending',
  id: 'auto-generated-id'
}
```

## Security Considerations

1. **Production Rules**: Update Firestore rules for production
2. **Data Validation**: Consider adding server-side validation
3. **Rate Limiting**: Implement rate limiting for form submissions
4. **CAPTCHA**: Add CAPTCHA for spam prevention

## Monitoring and Analytics

1. **Firebase Analytics**: Track form submissions and user behavior
2. **Performance Monitoring**: Monitor page load times
3. **Crashlytics**: Track JavaScript errors

## Backup and Recovery

1. Set up automated backups in Firebase Console
2. Export data regularly for local backups
3. Set up alerts for unusual activity

## Cost Management

1. Monitor usage in Firebase Console
2. Set up billing alerts
3. Optimize queries to reduce costs

## Support and Documentation

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Firebase Console](https://console.firebase.google.com/)

---

**Note**: Remember to replace the placeholder configuration with your actual Firebase project details!