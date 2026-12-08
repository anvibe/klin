// A ruled heading row: big title on the left, whatever belongs in the column on the right.
export default function SectionHead({ id, title, as: Heading = "h2", children }) {
  return (
    <div className="split">
      <Heading id={id} className="display split-pad">
        {title}
      </Heading>
      <div className="aside">{children}</div>
    </div>
  );
}
