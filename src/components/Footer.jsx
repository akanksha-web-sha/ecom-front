export default function Footer() {
  return (
    <footer>
      <div className="h-[500px] w-[vh] bg-black">
        <div className="grid gap-4 grid-cols-3 px-12">
          {Array.from({ length: 3 }).map(() => (
            <div className=" flex items-center gap-4 p-8 rounded-xl h[60px]  mt-[90px]">
              <p className="text-left  text-white font-bold">
                Shop <br /><br />
                New In <br />
                All Products
              </p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
