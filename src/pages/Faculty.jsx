import { useEffect, useState } from "react";
import FacultyCard from "../components/FacultyCard";

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFaculty();
  }, []);

  const fetchFaculty = async () => {
    try {
      const response = await fetch(
        "https://admin.nitp.ac.in/api/faculty?type=balaji.cs@nitp.ac.in"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch faculty data");
      }

      const data = await response.json();
      setFaculty(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
  <div className="w-12 h-12 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
</div>
    );

  if (error)
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        <p>Error: {error}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-12">
          Faculty Directory
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {faculty.map((member, index) => (
            <FacultyCard key={index} member={member} />
          ))}
        </div>
      </div>
    </div>
  );
}