import type { ReactNode, Ref } from "react";

type Props = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  /** El mismo texto con marcas. Va detras y tambien da el alto al campo. */
  children: ReactNode;
  ref?: Ref<HTMLTextAreaElement>;
};

/** Campo que crece con lo que se escribe y puede llevar marcas detras. */
export function TextField({ id, label, value, placeholder, onChange, children, ref }: Props) {
  return (
    <>
      <h3>
        <label htmlFor={id}>{label}</label>
      </h3>
      <div className="tic">
        <div className="tic__marks" aria-hidden="true">
          {children}
          {"\n"}
        </div>
        <textarea
          ref={ref}
          id={id}
          value={value}
          placeholder={placeholder}
          maxLength={5000}
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </>
  );
}
