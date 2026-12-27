<div dir="rtl">

# Help Desk: מערכת לניהול קריאות שירות

מערכת שבה עובדים פותחים קריאות שירות, טכנאים מטפלים בהן, ומנהלים מנהלים את התהליך כולו, עם צ'אט והתראות בזמן אמת.

> **מצב הפרויקט:** שלב תכנון הארכיטקטורה. המאגר מכיל את מבנה התיקיות והקבצים, והמימוש ייכתב לאחר אישור המבנה.

## טכנולוגיות

Node.js, Express, MongoDB, Mongoose, JWT, Multer, Socket.IO, dotenv, Git

## סוגי משתמשים

| תפקיד | הרשאות |
|---|---|
| עובד (`employee`) | פותח קריאות, צופה רק בקריאות שפתח, מוסיף תגובות וקבצים |
| טכנאי (`technician`) | צופה בקריאות שהוקצו לו, משנה סטטוס, מתכתב עם העובד, מצרף קבצים |
| מנהל (`admin`) | צופה בכל הקריאות, מקצה לטכנאים, מנהל משתמשים, צופה בנתוני המערכת |

## ארכיטקטורה

השרת מחולק לשלוש שכבות. כל שכבה פונה רק לזו שמתחתיה.

| שכבה | תפקיד |
|---|---|
| `api` | תקשורת עם הלקוח: קבלת בקשות, בדיקת קלט והחזרת JSON |
| `bl` | הכללים העסקיים: מי רשאי לבצע מה, ומה קורה בכל פעולה |
| `dal` | גישה לנתונים: MongoDB וקבצים |

מסלול של בקשה:

</div>

```
Route -> Middlewares -> Validator -> Controller -> Service -> Repository -> Model -> MongoDB
```

<div dir="rtl">

`sockets` היא כניסה נוספת לשרת, לצד `api`, וגם היא פונה רק ל-`bl`.
`common` מכילה קוד שמשותף לכל השכבות ואינו תלוי באף אחת מהן.

## מבנה התיקיות

</div>

```
helpdesk/
├── client/
├── server/
│   ├── api/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   └── controllers/
│   ├── bl/
│   ├── dal/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── fileStorage.js
│   │   └── mongoConnect.js
│   ├── sockets/
│   ├── common/
│   ├── uploads/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── .gitignore
└── README.md
```

<div dir="rtl">

## תפקיד התיקיות והקבצים

### קבצים ראשיים

| קובץ | תפקיד |
|---|---|
| `server.js` | התחברות למסד, הפעלת השרת וחיבור Socket.IO |
| `app.js` | הגדרת Express, רישום הנתיבים וה-middlewares |
| `.env.example` | שמות משתני הסביבה הנדרשים |
| `uploads/` | הקבצים שהועלו. התוכן אינו נשמר ב-Git |
| `client/` | צד הלקוח |

### `api/`

| תיקייה או קובץ | תפקיד |
|---|---|
| `routes/` | התאמה בין כתובת לקוד שמטפל בה. קובץ לכל נושא |
| `controllers/` | לקיחת הנתונים מהבקשה, קריאה ל-service והחזרת תשובה |
| `validators/` | בדיקת קלט: אימייל, אורך סיסמה, עדיפות וסטטוס חוקיים |
| `middlewares/authenticate.js` | זיהוי המשתמש לפי JWT |
| `middlewares/authorize.js` | בדיקה שתפקיד המשתמש מתאים לפעולה |
| `middlewares/upload.js` | קליטת תמונות ו-PDF בעזרת Multer |
| `middlewares/errorHandler.js` | החזרת כל השגיאות ב-JSON אחיד |

### `bl/`

| קובץ | תפקיד |
|---|---|
| `auth.service.js` | הרשמה, התחברות ויצירת JWT |
| `user.service.js` | יצירה, עדכון והשבתה של משתמשים |
| `ticket.service.js` | פתיחת קריאה, הקצאה, שינוי סטטוס ורישום היסטוריה |
| `comment.service.js` | תגובות והודעות צ'אט |
| `attachment.service.js` | צירוף קבצים לקריאה |
| `notification.service.js` | יצירת התראות וסימונן כנקראו |
| `dashboard.service.js` | נתונים מסכמים לפי סוג המשתמש |
| `events.js` | הודעה על אירועים במערכת, כדי ש-`sockets` ישלחו אותם בלי שה-`bl` יהיה תלוי בהם |

### `dal/`

| תיקייה או קובץ | תפקיד |
|---|---|
| `models/` | הגדרת מבנה הנתונים בעזרת Mongoose |
| `repositories/` | השאילתות למסד. קובץ לכל model |
| `fileStorage.js` | קריאה ומחיקה של קבצים בדיסק |
| `mongoConnect.js` | חיבור ל-MongoDB |

### `sockets/`

| קובץ | תפקיד |
|---|---|
| `index.js` | הפעלת Socket.IO ואימות המשתמש בחיבור |
| `chat.socket.js` | צ'אט בזמן אמת בתוך קריאה |
| `notification.socket.js` | שליחת התראות למשתמשים |

### `common/`

| קובץ | תפקיד |
|---|---|
| `constants.js` | תפקידים, סטטוסים ועדיפויות |
| `AppError.js` | מחלקת שגיאה הכוללת הודעה וקוד סטטוס |

## מסד הנתונים

| אוסף | שדות |
|---|---|
| `users` | `name`, `email`, `password`, `role`, `phone`, `avatar`, `isActive` |
| `tickets` | `title`, `description`, `category`, `priority`, `status`, `employee`, `technician`, `createdAt`, `updatedAt` |
| `comments` | `ticket`, `user`, `message`, `type`, `createdAt` |
| `notifications` | `user`, `message`, `isRead`, `createdAt` |
| `attachments` | `ticket`, `uploadedBy`, `originalName`, `path`, `mimeType`, `size`, `createdAt` |
| `tickethistories` | `ticket`, `changedBy`, `field`, `oldValue`, `newValue`, `createdAt` |

- **סטטוסים:** `Open`, `In Progress`, `Waiting for Employee`, `Resolved`, `Closed`
- **עדיפויות:** `Low`, `Medium`, `High`, `Critical`

## החלטות תכנון

- **הפרדה בין `authorize` ל-`bl`:** ה-middleware בודק רק תפקיד. הבדיקה אם הקריאה שייכת למשתמש היא כלל עסקי, ולכן היא ב-`bl`.
- **תגובות וצ'אט באוסף אחד:** לשניהם אותו מבנה, והשדה `type` (`comment` או `chat`) מבדיל ביניהם.
- **היסטוריה באוסף נפרד:** `tickets` שומר את המצב הנוכחי, ו-`tickethistories` את השינויים שהיו.
- **השבתת משתמש במקום מחיקה:** `isActive` הופך ל-`false`, והקריאות של המשתמש נשארות תקינות.
- **סגירת קריאה:** רק הטכנאי שהוקצה לה או מנהל.

## פורמט שגיאה

</div>

```json
{ "success": false, "message": "Ticket not found" }
```

<div dir="rtl">

## התקנה והרצה

ההוראות מתארות את ההרצה לאחר השלמת המימוש.

**דרישות מוקדמות:** Node.js ו-MongoDB.

1. התקנת החבילות:

</div>

```
cd server
npm install
```

<div dir="rtl">

2. יצירת קובץ `.env` בתיקייה `server` לפי `.env.example`:

| משתנה | תפקיד |
|---|---|
| `PORT` | הפורט של השרת |
| `MONGO_URI` | כתובת מסד הנתונים |
| `JWT_SECRET` | מפתח סודי לחתימת ה-JWT |
| `JWT_EXPIRES_IN` | משך התוקף של ה-JWT |
| `CLIENT_URL` | כתובת צד הלקוח, עבור CORS |

3. הפעלת השרת:

</div>

```
npm start
```

<div dir="rtl">

### יצירת מנהל ראשון

בהרשמה רגילה נוצר משתמש בתפקיד עובד. כדי ליצור מנהל ראשון, נרשמים למערכת ומעדכנים ב-MongoDB את השדה `role` של המשתמש ל-`admin`.

</div>
