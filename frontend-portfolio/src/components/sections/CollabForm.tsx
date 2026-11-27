import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Rocket } from "lucide-react";

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzOPQ4OOfJcp76KYroBfH3KTq50BKKw1_XjPhrTeEP6NlD6R1lLPkNjBONgJqY_B-GIaw/exec";
export default function CollabForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    project: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setLoading(true);
  setStatus("idle");

  try {
    const formData = new URLSearchParams();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("project", form.project);
    formData.append("message", form.message);

    const res = await fetch(WEB_APP_URL, {
      method: "POST",
      body: formData,
    });

    const text = await res.text();
    console.log("Server response:", text);

    setStatus("success");
    setForm({ name: "", email: "", project: "", message: "" });
  } catch (err) {
    console.error(err);
    setStatus("error");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="max-w-3xl mx-auto mt-10">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card/50 border border-border/40 rounded-xl p-8 space-y-6 backdrop-blur-md"
      >
        <h3 className="text-2xl font-display text-primary tracking-wider">
          Request Collaboration
        </h3>

        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
          className="w-full bg-transparent border border-border/40 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
        />

        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Your Email"
          required
          className="w-full bg-transparent border border-border/40 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
        />

        <input
          name="project"
          value={form.project}
          onChange={handleChange}
          placeholder="Project / Idea"
          required
          className="w-full bg-transparent border border-border/40 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
        />

        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Tell me about your collaboration idea..."
          rows={4}
          required
          className="w-full bg-transparent border border-border/40 rounded-lg px-4 py-3 focus:outline-none focus:border-primary transition"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full border border-primary text-primary py-3 rounded-lg flex items-center justify-center gap-3 hover:bg-primary/10 transition"
        >
          {loading ? (
            <motion.div
              animate={{ x: [0, 20, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="flex items-center gap-2"
            >
              <Rocket className="w-5 h-5" />
              Sending...
            </motion.div>
          ) : (
            <>
              <Send className="w-4 h-4" />
              Send Request
            </>
          )}
        </button>

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-green-400 text-sm text-center"
          >
            🚀 Request transmitted successfully.
          </motion.div>
        )}

        {status === "error" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm text-center"
          >
            ⚠ Transmission failed. Try again.
          </motion.div>
        )}
      </motion.form>
    </div>
  );
}
