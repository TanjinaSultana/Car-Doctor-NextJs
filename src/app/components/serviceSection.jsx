import dbConnect from '@/lib/mongodb';
import React from 'react';

const serviceSection = async () => {
  // ✅ Connect to MongoDB
  const db = await dbConnect();
  const serviceCollection = db.collection('cars');
  const data = await serviceCollection.find({}).toArray();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {data.map((service) => (
        <div key={service._id} className="card bg-base-100 shadow-xl">
          <figure>
            <img
              src={service.img}
              alt={service.title}
              className="rounded-xl w-full h-56 object-cover"
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{service.title}</h2>
            <p>{service.description?.slice(0, 100)}...</p>
            <div className="card-actions justify-between items-center">
              <p className="text-lg font-bold text-primary">${service.price}</p>
              <button className="btn btn-primary">Details</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default serviceSection;
