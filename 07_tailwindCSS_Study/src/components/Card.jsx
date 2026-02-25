import React from 'react';

//here you can see channel="harrycoder"..the string value is default only shown when actutal value of channel not passed from App.jsx or not shown in UI
//anothersomeobj is object passed from App.jsx which cant be directly shown in UI 

function Card({channel="harrycoder", someobj, anotherchannel, anothersomeobj}) {
    
    //console.log("Props",props); //shows in console..we can chceck what props are passed
    //anothersomeobj is object passed from App.jsx which cant be directly shown in UI
    
    return (
    <div className="max-w-xs rounded-md shadow-md bg-black text-gray-100">
      <img
        src="https://picsum.photos/301"
        alt=""
        className="object-cover object-center w-full rounded-t-md h-72 bg-gray-500"
      />
      <div className="flex flex-col justify-between p-6 space-y-8">
        <div className="space-y-2">
          <h2 className="text-3xl font-semibold tracking-wide">{channel}</h2>
          <p className="text-gray-400">
            {anotherchannel}
          </p>
        </div>
        <button
          type="button"
          className="flex items-center justify-center w-full p-3 font-semibold tracking-wide rounded-md bg-gray-800 text-gray-200"
        >
          {someobj}
        </button>
      </div>
    </div>
  );
}

export default Card;   // ✅ add this