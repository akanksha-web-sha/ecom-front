export default function Reviews(){
    return(
        <div className="px-6 py-12 flex flex-col gap-12">
        <p className="capitalize text-4xl font-bold text-center">
          What our customers say
        </p>

        <div className="grid gap-4 lg:grid-cols-4 px-12">
          {Array.from({length: 4}).map(()=><div className="hover:scale-[1.1] duration-500 flex flex-col items-center gap-4 bg-[rgb(249,250,251)] p-8 rounded-xl">
            <div className="flex gap-[2px]">
              {Array.from({ length: 5 }).map(() => (
                <img className="w-4" src="./star.png" />
              ))}
            </div>

            <p className="text-center italic text-gray-500">
              "NARA's quality is exceptional. Every piece feels luxurious and is
              so comfortable to wear. I've received countless compliments!"
              <br />
              <br />
              <strong className="text-black">- Aisha Sharma</strong>
              <br />
              Mumbai, India
            </p>
          </div>)}
          
        </div>
      </div>
    )
}