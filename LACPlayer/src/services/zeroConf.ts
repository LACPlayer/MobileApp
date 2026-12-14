import Zeroconf from 'react-native-zeroconf'
import { MediaCenter } from '@/types/mediaCenter';

export const zeroconf = new Zeroconf()

export function scanForDevices() {
    zeroconf.on('start', () => console.log('Scan started'));
    zeroconf.on('found', name => console.log('Found', name));
    zeroconf.on('resolved', service => {
        const media: MediaCenter = {
            name: service.name,
            ip: service.addresses[0],
            port: service.port
        };
        deviceCallback?.(media);
    });
    zeroconf.on('remove', name => console.log('Gone', name));
    zeroconf.on('error', error => console.warn(error.domain, error.code, error.message));

    zeroconf.scan({ type: 'epikodi', protocol: 'tcp', domain: 'local.' });
};

let deviceCallback: ((device: MediaCenter) => void) | null = null;

export function onDeviceFound(callback: (device: MediaCenter) => void) {
    deviceCallback = callback;

    return () => {
        deviceCallback = null;
    };
}

export function stopScan() {
    zeroconf.stop();
};