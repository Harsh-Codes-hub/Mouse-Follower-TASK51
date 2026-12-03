const MouseState = ({title, val}) => {
  return (
    <div className="bg-transparent border border-white text-white aspect-video h-20 flex flex-col justify-center items-center">
      <h3>{title}</h3>
      <p>
        <span>{val}</span> px
      </p>
    </div>
  );
};

export default MouseState;
