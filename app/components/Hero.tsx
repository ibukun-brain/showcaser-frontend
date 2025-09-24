import { Link } from "react-router";

const Hero = () => {
  return (
    <header className="text-center py-20 px-4 bg-gray-900 text-white transition-colors duration-900">
      <h2 className="text-4xl font-bold mb-4">Hi, I'm Ibukun 👋</h2>
      <p className="text-kg text-gray-300 max-w-2xl mx-auto mb-6">
        A Results-driven Software Engineer with a passion for crafting scalable
        web applications and delivering smooth user experiences. My favourite
        toolbox includes Django, Django Rest Framework (DRF), ReactJS, backed by
        strong expertise in CI/CD pipelines for efficient and reliable
        deployments.
      </p>
      <div className="flex justify-center gap-4">
        <Link
          to="/projects"
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="border border-blue-500 text-blue-400 px-6 py-2 rounded hover:bg-blue-600 hover:text-white"
        >
          Contact Me
        </Link>
      </div>
    </header>
  );
};

export default Hero;
