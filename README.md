# CarDekho AI Consultant & Admin Dashboard

Hi there! 👋 This is my submission for the **CarDekho Full Stack Developer (AI-Native)** take-home assignment. 

I’ve built a platform that completely changes the car-buying experience. Instead of overwhelmed buyers clicking through dozens of confusing technical filters, they can simply type what they need in plain English (e.g., *"I have a family of 6 and need a safe car for highway trips"*). The AI parses their lifestyle and instantly matches them with the perfect cars from our database.

---

## ⚡ How to Run the App (Under 2 Minutes)

You only need `npm` to run this project locally.

1. **Clone the repository** and open the folder in your terminal.
2. **Create a `.env.local` file** in the root directory and add your keys:
   ```env
   GROQ_API_KEY=your_groq_api_key
   DB_URL=your_mongodb_connection_string
   ```
3. **Install Dependencies:**
   ```bash
   npm install
   ```
4. **Start the Development Server:**
   ```bash
   npm run dev
   ```
5. **Test it out!** 
   - Visit `http://localhost:3000` to interact with the AI Consultant.
   - Visit `http://localhost:3000/admin` to upload `sample_cars.csv` (included in the repo) and manage the inventory.

---

## 🛣️ Project Routes Explained

Here is exactly how the application is structured for the end user and the admin:

### Frontend Pages
- **`/` (Home)**: The main showroom. This contains the "Let AI Solve It" chat interface where users type their needs, alongside a beautiful grid of recommended cars.
- **`/admin`**: The Admin Database Dashboard. A secure area where non-technical staff can upload CSV files of car data and manage the database via a clean UI.

### Backend API Endpoints
- **`POST /api/recommend`**: Receives the user's natural language query, talks to the Groq AI model, cross-references our MongoDB inventory, and returns a personalized JSON shortlist.
- **`GET /api/admin/cars`**: Fetches the live inventory of all cars currently available in the MongoDB database for the admin dashboard.
- **`POST /api/admin/cars`**: Accepts a parsed CSV array from the frontend and performs a bulk `insertMany` into MongoDB.
- **`DELETE /api/admin/cars/[id]`**: A dynamic route that deletes a specific individual car from the database using its unique MongoDB ID.

---

## 🧠 What Actually Happens? (A Tour for the Interviewer)

If you are reviewing this code, you might wonder how the data flows. Here is exactly what happens when a user interacts with the platform:

1. **The User Asks a Question:** The user types *"I need a cheap electric car for city commutes"* into the chatbox on the home page (`app/page.js`).
2. **The Request is Sent:** The frontend sends this text to our lightweight controller at `app/api/recommend/route.js`.
3. **The Business Logic Takes Over:** The controller hands the query to `services/CarRecommendationService.js`. This is where the magic happens.
4. **Database Context:** The Service uses `repositories/CarRepository.js` to fetch all available cars from MongoDB so the AI knows exactly what is currently in stock.
5. **The AI Brain (Groq):** The Service builds a strict prompt containing the user's query and our active inventory, and sends it to the Llama 3.1 model via Groq. We strictly enforce that the AI must respond in JSON and only recommend cars we actually sell.
6. **The Result:** The AI returns a JSON object with a personalized explanation and a shortlist of 2-3 matching cars. The frontend renders this beautifully, instantly taking the user from "confused" to "confident."

*(Note: We designed this using **SOLID architecture principles**. Database logic stays in the Repository, AI logic stays in the Service, and API Routes act only as messengers. This makes the code highly modular and scalable.)*

---

## ❓ Answering the Assignment Questions

### What did you build and why? What did you deliberately cut?
**Built:** A conversational AI consultant that translates human lifestyle needs into database queries, paired with a full CRUD Admin Dashboard for non-technical staff to manage the inventory via CSV uploads.
**Cut:** I deliberately cut a complex authentication system (like NextAuth) and multi-page routing. I wanted to keep the MVP incredibly focused on the core problem: getting the user to a confident shortlist as fast as possible. I left the `/admin` route openly accessible to make testing easier for you.

### What’s your tech stack and why did you pick it?
- **Next.js (App Router):** The absolute fastest way to build a React frontend alongside serverless API routes.
- **MongoDB:** Highly flexible for storing varied car specifications.
- **Groq (Llama 3.1):** Picked specifically for its blazing-fast inference speeds. The AI needs to feel as fast as a standard website filter.
- **PapaParse:** For safe, client-side CSV parsing in the admin panel.

### What did you delegate to AI tools vs. do manually?
- **Delegated to AI:** Bootstrapping the initial UI components (CSS/React), refactoring the folder structure into the clean Service/Repository pattern, and generating mock translation dictionaries.
- **Done Manually:** The prompt engineering (forcing the AI to return strict JSON and handle unavailable brands gracefully), debugging Next.js caching issues, and making the product-scoping decisions (e.g., pivoting from a dangerous "Clear Entire Database" admin button to a safer, individual-delete layout).

### If you had another 4 hours, what would you add?
1. **Authentication:** Properly secure the `/admin` dashboard using Clerk or NextAuth.
2. **Vector Search (RAG):** Integrate Pinecone to perform semantic vector searches over hundreds of subjective user reviews, allowing the AI to recommend cars based on nuanced feedback (e.g., *"Which car has the quietest cabin?"*).
3. **Compare Feature:** A UI state that allows the user to click the AI's recommendations and view them in a side-by-side technical comparison table.
