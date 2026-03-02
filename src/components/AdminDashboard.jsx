import Layout from "./Layout";
import AdminAnalytics from "./AdminAnalytics";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const cards = [
    "Create Assignment",
    "Monitor Progress",
    "Review Analytics",
  ];

  return (
    <Layout title="Teacher Dashboard">
      <div className="grid grid-cols-3 gap-6 mb-8">
        {cards.map((title, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            className="p-6 border rounded-xl"
          >
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-gray-500 mt-1">
              Interactive module
            </p>
          </motion.div>
        ))}
      </div>

      <AdminAnalytics />
    </Layout>
  );
}