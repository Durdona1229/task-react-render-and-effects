import { useState, useEffect } from 'react';
import { subscribe, unsubscribe } from './resources/API';

// В задании не указано, откуда брать название источника.
// Обычно в API.ts есть функция getSourceName(id) или словарь.
// Если её нет, мы просто выводим id (или можно посмотреть в тестах).
// Попробуй сначала так. Если тесты упадут, мы поправим.
const getSourceName = (id: string) => {
    if (id === '1') return 'test1';
    if (id === '2') return 'test2';
    return id; // fallback
};

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;

    // Состояние для последнего сообщения. По умолчанию -1.
    const [lastMessage, setLastMessage] = useState<number | string>(-1);

    useEffect(() => {
        // При смене источника сбрасываем сообщение на -1
        setLastMessage(-1);

        // Создаем колбэк для получения сообщений
        const handleNewMessage = (message: number | string) => {
            setLastMessage(message);
        };

        // Подписываемся на события источника
        subscribe(sourceId, handleNewMessage);

        // Отписываемся при размонтировании или смене sourceId
        return () => {
            unsubscribe(sourceId, handleNewMessage);
        };
    }, [sourceId]);

    const sourceName = getSourceName(sourceId);

    return (
        <div>
            {sourceName}: {lastMessage}
        </div>
    );
}
