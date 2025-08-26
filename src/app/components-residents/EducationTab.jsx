"use client";

export default function EducationTab() {
  const articles = [
    {
      title: "Waste Segregation Basics",
      description: "Learn how to properly separate biodegradable, recyclable, and residual waste.",
      link: "#",
    },
    {
      title: "Why Recycling Matters",
      description: "Understand the impact of recycling on the environment and local community.",
      link: "#",
    },
    {
      title: "Composting at Home",
      description: "Simple steps to start composting kitchen waste in your backyard.",
      link: "#",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-gray-800">Educational Content</h2>
      <div className="space-y-3">
        {articles.map((article, i) => (
          <div
            key={i}
            className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition"
          >
            <h3 className="text-lg font-semibold text-indigo-600">{article.title}</h3>
            <p className="text-gray-600 text-sm mb-2">{article.description}</p>
            <a href={article.link} className="text-sm text-blue-500 hover:underline">
              Read more →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
