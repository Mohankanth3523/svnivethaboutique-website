const PREFIX = "mkzora";

export function setStorage(key, value) {

    try {

        localStorage.setItem(
            `${PREFIX}-${key}`,
            JSON.stringify(value)
        );

    } catch (error) {

        console.error(error);

    }

}

export function getStorage(key, defaultValue = null) {

    try {

        const value = localStorage.getItem(`${PREFIX}-${key}`);

        return value ? JSON.parse(value) : defaultValue;

    } catch (error) {

        console.error(error);

        return defaultValue;

    }

}

export function removeStorage(key) {

    localStorage.removeItem(`${PREFIX}-${key}`);

}

export function clearStorage() {

    Object.keys(localStorage).forEach(key => {

        if (key.startsWith(`${PREFIX}-`)) {
            localStorage.removeItem(key);
        }

    });

}

export function hasStorage(key) {

    return localStorage.getItem(`${PREFIX}-${key}`) !== null;

}