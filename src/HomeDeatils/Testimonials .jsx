import React from 'react';

const testimonials = [
  {
    id: 1,
    name: "Atlaf Hasan",
    photo: "https://randomuser.me/api/portraits/men/32.jpg",
    comment: "This platform helped me organize all my books in one place. Super easy and intuitive!",
    role: "Avid Reader",
  },
  {
    id: 2,
    name: "Nion Rahman",
    photo: "https://randomuser.me/api/portraits/women/44.jpg",
    comment: "The book management system is so smooth. I love the reading status feature!",
    role: "Book Lover",
  },
  {
    id: 3,
    name: "roj Hossain",
    photo: "https://randomuser.me/api/portraits/men/56.jpg",
    comment: "Excellent service and support. The token based auth makes me feel secure.",
    role: "Tech Enthusiast",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-gradient-to-r mt-10 from-indigo-100 via-purple-50 to-pink-100 py-20 px-6 max-w-11/12 mx-auto rounded-xl shadow-lg">
      <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-900 tracking-wide">
        What Our Users Say
      </h2>

      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map(({ id, name, photo, comment, role }) => (
          <div
            key={id}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-500 ease-in-out"
          >
            <div className="flex items-center mb-6 space-x-5">
              <img
                src={photo}
                alt={name}
                className="w-16 h-16 rounded-full object-cover border-4 border-indigo-500"
              />
              <div>
                <h3 className="text-xl font-semibold text-indigo-700">{name}</h3>
                <p className="text-sm text-indigo-400 italic">{role}</p>
              </div>
            </div>
            <p className="text-gray-700 text-lg leading-relaxed relative before:absolute before:-left-4 before:-top-3 before:text-indigo-400 before:text-5xl before:content-['“'] before:font-serif before:opacity-20">
              {comment}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
