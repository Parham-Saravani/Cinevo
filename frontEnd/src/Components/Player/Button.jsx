function Button({ Icon, onSmash, isDisabled = false, iconClass }) {
  return (
    <button
      disabled={isDisabled}
      className="group cursor-pointer hover:text-text-primary/80 text-text-primary transition-colors duration-300 outline-none"
      onClick={onSmash}
    >
      <Icon
        className={`${iconClass ? iconClass : "text-inherit size-6 max-md:size-5.5"}`}
      />
    </button>
  );
}

export default Button;
