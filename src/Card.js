import React from "react";

const Card = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-300">
      <section className="w-[600px] h-60 bg-slate-100 flex gap-6 p-6 rounded-xl shadow-md">
        <img
          src="./person_1.jpg"
          alt=""
          className="w-40 rounded-lg object-cover"
        />
        <div className="flex flex-col justify-center text-left">
          <h1 className="font-bold text-xl mb-2">John Doe</h1>
          <p>
            Profession: <span>Web Developer</span>
          </p>
          <p>
            Email: <span>johndoe@example.com</span>
          </p>
          <p>
            Phone: <span>+91 23232233</span>
          </p>
          <p>
            Website: <span>www.example.com</span>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Card;
