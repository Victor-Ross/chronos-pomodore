import styles from "./styles.module.css";

type DefaultInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  labelText?: string;
  ref: React.RefObject<HTMLInputElement | null>;
};

export function DefaultInput({ id, labelText, ...rest }: DefaultInputProps) {
  return (
    <>
      {labelText && <label htmlFor={id}>{labelText}</label>}
      <input className={styles.input} {...rest} />
    </>
  );
}
