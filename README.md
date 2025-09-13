# AI-Based Traffic Management System

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue)](https://github.com/jaggureddy11/AI-based-traffic-management-system)

An intelligent traffic management system developed for Smart India Hackathon (SIH) that uses AI and computer vision to optimize traffic signal timings at intersections. The system analyzes real-time video feeds from four directions, detects vehicles using YOLOv4, and employs a genetic algorithm to calculate optimal green light durations, reducing congestion and improving traffic flow.

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Usage](#-usage)
- [API Endpoints](#-api-endpoints)
- [Screenshots](#-screenshots)
- [Project Structure](#-project-structure)
- [Algorithm Details](#-algorithm-details)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

- **Real-time Vehicle Detection**: Utilizes YOLOv4 Tiny model for accurate vehicle detection from video streams
- **Multi-directional Analysis**: Processes video feeds from all four directions (North, South, East, West)
- **Genetic Algorithm Optimization**: Implements advanced GA to minimize traffic delay and optimize signal timings
- **Web-based Interface**: Modern React frontend with responsive design and dark/light theme support
- **RESTful API**: Flask-based backend with CORS support for seamless integration
- **Progress Tracking**: Real-time upload progress and processing status
- **Visualization**: Interactive 4-way intersection display showing optimized timings
- **File Validation**: Supports video files up to 200MB with type validation

## 🛠 Technology Stack

### Backend
- **Python 3.x**
- **Flask** - Web framework
- **OpenCV** - Computer vision library
- **YOLOv4 Tiny** - Object detection model
- **NumPy** - Numerical computations
- **SciPy** - Scientific computing
- **Matplotlib** - Data visualization

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **CSS3** - Styling with custom themes
- **HTML5** - Semantic markup

## 🏗 Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Video Upload  │───▶│  Vehicle Count  │───▶│  Optimization   │
│   (4 Directions)│    │  (YOLOv4)      │    │  (Genetic Algo)  │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         ▼                       ▼                       ▼
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React UI      │    │   Flask API     │    │   Optimized     │
│   (Frontend)    │    │   (Backend)     │    │   Timings       │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Installation

### Prerequisites

- Python 3.7+
- Node.js 14+
- Git

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/jaggureddy11/AI-based-traffic-management-system.git
   cd AI-based-traffic-management-system
   ```

2. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Download YOLOv4 Model Files**
   Place the following files in the `backend/` directory:
   - `yolov4-tiny.weights`
   - `yolov4-tiny.cfg`
   - `classes.txt`

## 💻 Usage

1. **Start Backend Server**
   ```bash
   cd backend
   python app.py
   ```
   Server runs on `http://localhost:5000`

2. **Start Frontend Server**
   ```bash
   cd frontend
   npm start
   ```
   Application opens at `http://localhost:3000`

3. **Upload Videos**
   - Select exactly 4 video files (one for each direction)
   - Supported formats: MP4, AVI, MOV
   - Maximum file size: 200MB per video

4. **View Results**
   - System processes videos and detects vehicles
   - Genetic algorithm optimizes signal timings
   - Results displayed with interactive intersection visualization

## 📡 API Endpoints

### GET /
Returns API status and available endpoints.

**Response:**
```json
{
  "status": "ok",
  "message": "AI Traffic Management backend is running",
  "upload_endpoint": "POST /upload (multipart/form-data, field name: videos x4)"
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy"
}
```

### POST /upload
Upload 4 directional videos for processing.

**Request:**
- Method: POST
- Content-Type: multipart/form-data
- Body: 4 video files with field name `videos`

**Response:**
```json
{
  "north": 25,
  "south": 30,
  "west": 20,
  "east": 35
}
```

## 📸 Screenshots

![Application Interface](screenshots/1.png)
*Main application interface with upload panel*

![Results Display](screenshots/2.png)
*Optimized timings with intersection visualization*

![Processing Status](screenshots/3.png)
*Real-time processing with progress tracking*

## 📁 Project Structure

```
AI-based-traffic-management-system/
├── backend/
│   ├── app.py              # Flask application
│   ├── yolov4.py           # Vehicle detection module
│   ├── algo.py             # Genetic algorithm optimization
│   ├── requirements.txt    # Python dependencies
│   ├── yolov4-tiny.weights # YOLO model weights
│   ├── yolov4-tiny.cfg     # YOLO configuration
│   └── classes.txt         # Object classes
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js          # Main React component
│   │   ├── components/     # React components
│   │   ├── styles.css      # Application styles
│   │   └── index.js
│   └── package.json        # Node dependencies
├── screenshots/            # Application screenshots
├── uploads/                # Temporary video storage
└── README.md
```

## 🧬 Algorithm Details

### Vehicle Detection
- Uses YOLOv4 Tiny for efficient real-time detection
- Tracks vehicle counts over 30-second windows
- Calculates mean peak values for traffic density

### Genetic Algorithm Optimization
- **Population Size**: 400 individuals
- **Generations**: 25 iterations
- **Selection**: Roulette wheel selection with exponential scaling
- **Crossover**: Single-point crossover
- **Mutation**: Gaussian mutation with 2% rate
- **Inversion**: 20% probability for diversity
- **Fitness Function**: Minimizes total traffic delay based on Webster's formula

### Optimization Parameters
- Green time range: 10-60 seconds
- Cycle time: 148 seconds (160 - 12 for yellow/red)
- Road capacity: 20 vehicles per direction

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Smart India Hackathon** for the problem statement
- **YOLOv4** team for the object detection model
- **OpenCV** community for computer vision tools
- **Flask** and **React** communities for excellent frameworks

## 📞 Contact

For questions or support, please open an issue on GitHub.

---

**Developed for Smart India Hackathon 2023**
