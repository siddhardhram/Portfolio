import { useEffect, useState } from 'react';

export const TypewriterEffect = ({
  words,
  className,
  cursorClassName,
}: {
  words: {
    text: string;
    className?: string;
  }[];
  className?: string;
  cursorClassName?: string;
}) => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const word = words[currentWordIndex].text;
    let timer: ReturnType<typeof setTimeout>;

    if (!isDeleting && currentText === word) {
      timer = setTimeout(() => setIsDeleting(true), 1600);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
      return;
    } else {
      timer = setTimeout(
        () => {
          setCurrentText((prev) =>
            isDeleting
              ? word.substring(0, prev.length - 1)
              : word.substring(0, prev.length + 1)
          );
        },
        isDeleting ? 40 : 80
      );
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words]);

  return (
    <div className={className}>
      <span className={words[currentWordIndex].className}>{currentText}</span>
      <span className={cursorClassName || 'animate-pulse'}>|</span>
    </div>
  );
};
