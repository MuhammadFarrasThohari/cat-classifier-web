const BoxWrapper = ({ children }) => {
  return (
    <div className="bg-white p-2 rounded-2xl m-8 drop-shadow-xl/40">
      <div
        className={`bg-white md:text-4xl text-2xl md:p-12 p-4 rounded-2xl border-dashed border-4 text-center flex flex-col md:gap-8 gap-4 items-center transition-colors`}
      >
        {children}
      </div>
    </div>
  );
};

export default BoxWrapper;
