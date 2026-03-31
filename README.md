This **S2D (Sketch to Design)** AI SaaS project featured in a hackathon.

-----

# 🎨 S2D - AI Sketch-to-Design SaaS

**S2D** is a cutting-edge AI-powered SaaS application designed specifically for designers and normal people. Unlike tools that aim to replace experts, S2D empowers them by converting hand-drawn wireframes and sketches into high-fidelity, professional UI designs in seconds.

## 🚀 Overview

S2D (Sketch to Design) provides a collaborative canvas where designers can sketch ideas, build mood boards, and leverage AI to generate standardized style guides and full-blown UI designs based on their creative input.

### Key Features
[README.md](README.md)
* **Real-time Canvas:** A Figma-like editing experience with pen tools, shapes, text, and zooming capabilities.
* **AI Style Guide Generator:** Automatically generates custom color palettes and typography sets by analyzing images in your mood board.
* **Sketch-to-UI Conversion:** Draw wireframes within frames and use AI to transform those rough sketches into polished designs.
* **Optimistic UI:** Powered by Convex for "blazing fast" interactions and real-time database synchronization.
* **Mood Boards:** A dedicated space to drop inspiration images that influence the AI's design output.
* **Authentication:** Secure Google Authentication for seamless user onboarding.

-----

## 🛠️ Tech Stack

| Category | Technology                                                          |
| :--- |:--------------------------------------------------------------------|
| **Framework** | Next.js (React)                                                     |
| **Database/Backend** | [Convex](https://www.convex.dev/) (Real-time features)              |
| **Authentication** | [Convex Auth](https://labs.convex.dev/auth/setup) / [Google Auth](https://labs.convex.dev/auth/config/oauth/google) |
| **Styling** | Tailwind CSS & Shadcn UI                                            |
| **State Management** | Redux Toolkit                                                       |
| **AI Integration** | Custom AI models for image-to-design processing                     |
| **Deployment** | Sevalla / Vercel (CI/CD Pipeline)                                   |

-----

## 📦 Installation & Setup

### Prerequisites

- Node.js installed
- Pnpm
- A Convex account
- Google develop account API keys for authentication

### Steps

1.  **Clone the repository**

    ```bash
    git clone https://github.com/habibullah-m/s2d S2D
    cd S2D
    ```

2.  **Install dependencies** 

    ```bash
    pnpm install
    # or
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env.local` file and add your credentials for Convex, Google ID, Google Secret, and any AI provider used or just copy `.env.example`.

4.  **Initialize Convex** 

    ```bash
    pnpx convex dev
    ```

5.  **Run the development server**

    ```bash
    pnpm run dev
    ```

-----

## 🏗️ Project Structure

* `/convex`: Contains database schemas and server-side functions.
* `/components/ui`: Reusable UI components (Buttons, Avatars, etc.).
* `/store`: Redux Toolkit logic for managing global application state.
* `/provider.tsx`: Client-side providers for Convex and Auth integration.

-----

## 🌐 Deployment

The project is built with a production-ready **CI/CD pipeline**. It is recommended to deploy using **Sevalla** or similar platforms that support environment variable management for different branches (e.g., staging vs. production).

-----

*Project inspired by the*