# 🧠 CIFAR-10 Image Classification Frontend

This project provides a **Next.js + TypeScript** web interface that allows users to upload an image and receive a prediction from a trained CIFAR-10 model hosted in a Flask backend.

Frontend Repository: **imageclassification-front**  
Backend Repository: [imageclassification-back](https://github.com/yh2mai/imageclassification-back)

---

## 🚀 Project Purpose

The frontend enables users to upload an image (e.g., airplane, car, bird, cat, etc.), sends it to the backend API, and displays the model's predicted class label for that image.

---

## 🧩 Tech Stack

- **Next.js (TypeScript)** — for UI and routing  
- **React** — for building interactive components  
- **Flask (Backend)** — handles inference requests (separate project)  
- **Axios / Fetch API** — for sending image data to the backend  
- **Tailwind CSS** *(if applicable)* — for styling  

---

## 📁 Project Structure

```
.
├── public/              # Static assets (icons, images, etc.)
├── src/
│   ├── app/api/         # API routes (e.g., server-side functions)
│   ├── utils/           # Helper functions for requests or processing
│   └── components/      # Reusable React components (if any)
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation and Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yh2mai/imageclassification-front.git
cd imageclassification-front
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Set up backend connection

Make sure your Flask backend is running locally.  
By default, the frontend expects it at:

```
http://127.0.0.1:5000
```

If your backend runs on a different port, update the environment variable in `.env.local`:

```bash
BACK_ENDPOINT=http://localhost:5000
```

### 4️⃣ Run the development server

```bash
npm run dev
```

Open the app in your browser at [http://localhost:3000](http://localhost:3000).

---

## 🖼️ How It Works

1. User uploads an image via the interface.  
2. The image is sent to the Flask backend (`/predict` endpoint).  
3. The backend processes the image using the CIFAR-10 trained model.  
4. The predicted class (e.g., *airplane, car, cat*) is returned and displayed.

---

## 🧠 CIFAR-10 Classes

The model can recognize 10 categories:

`airplane, automobile, bird, cat, deer, dog, frog, horse, ship, truck`

---

## 🧑‍💻 Author

Developed by [Yong-Hao Mai](https://github.com/yh2mai)

---

## 🪪 License

This project is open source under the MIT License.
