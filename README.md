# 🚀 Coders of Bangalore - Instagram Analytics Dashboard

A comprehensive web-based analytics dashboard for Instagram data analysis of OpenAI followers from Bangalore.

## 📁 Project Structure

```
coders_of_bangalore/
├── app.py                    # Flask backend application
├── data.json                 # Parsed user data
├── finaldata.txt             # Raw Instagram data
├── coders_of_bangalore.ipynb # Jupyter notebook with analysis
├── requirements.txt          # Python dependencies
├── templates/
│   └── index.html           # Main HTML template
├── static/
│   ├── style.css            # Styling
│   └── script.js            # Frontend functionality
└── README.md                # This file
```

## ✨ Features

- **📊 Analytics Dashboard**: View key metrics and insights
  - Total users count
  - Total categories
  - User with maximum posts
  - User with maximum followers
  - User with maximum following
  - Category distribution

- **👥 User Browse**: View all users with sortable features
  - Sort by username, followers, posts, or following
  - View detailed user information
  - Display user bio and category

- **🔍 Search**: Search users by username or name
  - Real-time search results
  - View matching user profiles

## 🛠️ Setup Instructions

### Prerequisites
- Python 3.7+
- pip (Python package manager)

### Installation

1. **Navigate to project directory**
```bash
cd "path\to\coders of bng"
```

2. **Install dependencies**
```bash
pip install -r requirements.txt
```

3. **Ensure data files exist**
   - `data.json` should be in the project root
   - If not, run the Jupyter notebook first to generate it

### Running the Application

1. **Start the Flask server**
```bash
python app.py
```

2. **Open in browser**
```
http://localhost:5000
```

3. **Navigate the dashboard**
   - Click on "Analytics" to see key insights
   - Click on "Users" to browse all users with sorting
   - Click on "Search" to find specific users

## 🔧 API Endpoints

All endpoints are accessed from the running Flask server:

### GET `/` 
Returns the main dashboard HTML page

### GET `/api/analytics`
Returns analytics data including:
- Total users count
- User with maximum posts
- User with maximum followers
- User with maximum following
- List of all categories
- Category count

**Response:**
```json
{
  "total_users": 150,
  "max_posts": {...},
  "max_followers": {...},
  "max_following": {...},
  "categories": [...],
  "category_count": 13
}
```

### GET `/api/users`
Returns list of all users with their data

**Response:**
```json
[
  {
    "username": "user123",
    "No of posts": 150,
    "No of followers": 50000,
    "No of following": 200,
    "Name": "John Doe",
    "type_of_page": "Entrepreneur",
    "Bio": "User bio..."
  },
  ...
]
```

### GET `/api/user/<username>`
Returns details for a specific user

**Parameters:**
- `username`: Instagram username

**Response:**
```json
{
  "username": "user123",
  "No of posts": 150,
  "No of followers": 50000,
  "No of following": 200,
  "Name": "John Doe",
  "type_of_page": "Entrepreneur",
  "Bio": "User bio..."
}
```

### GET `/api/search?q=<query>`
Search users by username or name

**Parameters:**
- `q`: Search query

**Response:**
```json
[
  {...},
  {...}
]
```

## 🎨 Frontend Features

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **Vanilla JavaScript**: No external dependencies (except Flask)
- **Responsive Design**: Works on desktop, tablet, and mobile

### Design Highlights
- Dark theme with gradient backgrounds
- Smooth animations and transitions
- Interactive cards with hover effects
- Responsive grid layouts
- Accessible navigation

## 📊 Data Format

The `data.json` file contains parsed Instagram user data:

```json
{
  "username": "string",
  "No of posts": "integer",
  "No of followers": "integer",
  "No of following": "integer",
  "Name": "string",
  "type_of_page": "string",
  "Bio": "string"
}
```

## 🔄 Data Pipeline

1. **Raw Data**: Download Instagram followers data into `finaldata.txt`
2. **Parsing**: Run `coders_of_bangalore.ipynb` to parse and clean data
3. **Output**: Generates `data.json` with structured data
4. **Backend**: Flask app loads and serves this data
5. **Frontend**: Interactive dashboard displays the insights

## 🚀 Running the Jupyter Notebook

If you need to regenerate `data.json`:

```bash
jupyter notebook coders_of_bangalore.ipynb
```

The notebook performs:
- Data parsing and cleaning
- Extraction of user statistics
- Identification of users with:
  - Maximum posts
  - Maximum followers
  - Maximum following
- Category analysis

## 📝 Notes

- Ensure `finaldata.txt` has raw Instagram data before running the notebook
- The `data.json` file is automatically loaded by the Flask app
- All user data is processed locally (no external API calls)
- The application uses only standard libraries and Flask

## 🔐 Privacy

This dashboard only analyzes publicly available Instagram data. All data is stored locally and not transmitted to external services.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created for Coders of Bangalore - Instagram Analytics Challenge

---

**Happy Analytics! 📊✨**
