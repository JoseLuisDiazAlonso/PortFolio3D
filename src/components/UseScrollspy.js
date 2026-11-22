import {useEffect, useState} from 'react';

/**Devuelve el id de la sección visible en el viewport */

export function useScrollSpy (ids) {
    const [activeId, setActiveId] = useState();
    useEffect(() => {
        const elements = ids.map((id) => document.getElementById(id)).filter(Boolean); //Ignoran los elementos que no existen en el DOM
        if (elements.length === 0) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveId(entry.target.id);
                }
            });
        }, {rootMargin: "-45% 0px -50% 0px"});
        elements.forEach((el) => observer.observe(el));
        return () => {
            observer.disconnect();
        };
    }, [ids]);

    return activeId;
}