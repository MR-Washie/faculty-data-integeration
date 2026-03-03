export default function FacultyCard({ member }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <img
            src={member.image || "/default-avatar.png"}
            alt={member.name}
            className="w-20 h-20 rounded-full object-cover border"
          />
          <div>
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-gray-600">{member.designation}</p>
          </div>
        </div>

        <div className="space-y-2 text-sm text-gray-700">
          <p><strong>Email:</strong> {member.email}</p>
          <p><strong>Department:</strong> {member.department}</p>
          <p><strong>Qualification:</strong> {member.qualification}</p>
        </div>

        <div className="mt-4">
          <button className="text-blue-600 font-medium hover:underline">
            View Profile →
          </button>
        </div>
      </div>
    </div>
  );
}