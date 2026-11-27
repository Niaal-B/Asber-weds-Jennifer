import { wedding } from '@/content/wedding';

type Props = {
  as?: 'h1' | 'p';
  className: string;
  id?: string;
  /** class put on each name span (the hero/closing use "n" for the GSAP selectors) */
  nameClass?: string;
  /** set when the element is not a heading, so screen readers hear "X and Y" */
  label?: boolean;
  /** adds data-reveal so the scroll reveal animation picks it up */
  reveal?: boolean;
};

export function CoupleNames({ as: Tag = 'p', className, id, nameClass, label, reveal }: Props) {
  return (
    <Tag className={className} id={id} data-reveal={reveal ? '' : undefined} aria-label={label ? `${wedding.groom} and ${wedding.bride}` : undefined}>
      <span className={nameClass}>{wedding.groom}</span>
      <span className="amp" aria-hidden="true">&amp;</span>
      <span className={nameClass}>{wedding.bride}</span>
    </Tag>
  );
}
