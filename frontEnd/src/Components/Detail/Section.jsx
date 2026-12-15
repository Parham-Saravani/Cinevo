function Section({ children, needMB = false, id }) {
  return (
    <section id={id} className={`mt-5 ${needMB && "mb-15"}`}>
      <div className="container mx-auto">{children}</div>
    </section>
  );
}

export default Section;
