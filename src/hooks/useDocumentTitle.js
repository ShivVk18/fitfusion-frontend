import { useEffect } from 'react';

export const useDocumentTitle = (title) => {
  useEffect(() => {
    const baseTitle = 'FitFusion AI';
    document.title = title ? `${title} | ${baseTitle}` : 'FitFusion AI — Premium Personal Fitness Platform';
  }, [title]);
};

export default useDocumentTitle;
