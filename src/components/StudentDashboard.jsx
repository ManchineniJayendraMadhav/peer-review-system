import { useState } from "react";
import Layout from "./Layout";
import { motion } from "framer-motion";
export default function StudentDashboard() {
  const [feedback, setFeedback] = useState("");

  return (
    <Layout title="Student Dashboard">
      <div className="grid grid-cols-2 gap-8">
        <div className="p-6 border rounded-xl">
          <h3 className="font-semibold text-lg mb-2">Assigned Project</h3>
          <p className="text-sm text-gray-500">
            Collaborative Web Application
          </p>
        </div>

        <div className="p-6 border rounded-xl">
          <h3 className="font-semibold text-lg mb-2">Peer Feedback</h3>

          <textarea
            className="w-full border rounded-lg p-3 text-sm"
            rows="4"
            placeholder="Write clear, constructive feedback..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />

          <button
            onClick={() => alert("Feedback submitted (mock)")}
            className="mt-4 bg-black text-white px-5 py-2 rounded-lg hover:opacity-80 transition"
          >
            Submit Feedback
          </button>
          <div className="mt-6 text-sm text-gray-400 italic">
  No real-time collaboration enabled yet (prototype view)
</div>
        </div>
        <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.4 }}
  className="p-6 border rounded-xl"
></motion.div>
      </div>
    </Layout>
  );
}