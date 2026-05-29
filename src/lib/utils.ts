export const classNames = (...classes: Array<string | undefined | null | false>) => {
  return classes.filter(Boolean).join(' ');
};

export const smoothScroll = (id: string) => {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

export const validateEmail = (email: string) => {
  return /^\S+@\S+\.\S+$/.test(email);
};

export const formatNumber = (value: number) => {
  return value.toLocaleString('en-US');
};
