// Import images
import imgSedan from '../assets/images/transport/dezire.jpg';
import imgSuv from '../assets/images/transport/crystanew.jpg';
import imgTempo from '../assets/images/transport/tempo.jpg';
import imgVolvoSemi from '../assets/images/transport/volvo_semi.jpg';
import imgVolvoMulti from '../assets/images/transport/volvo_multi.jpg';
import imgBusDeluxe from '../assets/images/transport/bus_sleeper.jpg';
import imgBusSleeper from '../assets/images/transport/bus_sleeper.jpg';
import imgHeli from '../assets/images/transport/heli.jpg';
import imgCharter from '../assets/images/transport/heli.jpg';
import imgToyTrain from '../assets/images/transport/toytrain.jpg';
import imgVande from '../assets/images/transport/vandebharat.jpg';
import imgEtios from '../assets/images/transport/etios.jpg';
import imgAura from '../assets/images/transport/aura.jpg';
import imgAmaze from '../assets/images/transport/amaze.jpg';
import imgErtiga from '../assets/images/transport/eartiga.jpg';
import imgRumion from '../assets/images/transport/rumion.jpg';
import imgScorpio from '../assets/images/transport/Scorpio.jpg';
import imgScorpion from '../assets/images/transport/scorpion.jpg';
import imgForce from '../assets/images/transport/force.jpg';
import imgJimny from '../assets/images/transport/jimny.jpg';

import imgOffroad from '../assets/images/transport/Gurkha.jpg';

export const transport = {
    taxi: [
        { id: 'tx1', name: 'Sedan', type: 'Comfort', pricePerKm: 3000, seats: 4, images: [{ url: imgSedan, name: 'Dzire' }, { url: imgEtios, name: 'Etios' }, { url: imgAura, name: 'Aura' }, { url: imgAmaze, name: 'Amaze' }], image: imgSedan },
        { id: 'tx2', name: 'SUV', type: 'Luxury', pricePerKm: 5000, seats: 6, images: [{ url: imgSuv, name: 'Innova Crysta' }, { url: imgErtiga, name: 'Ertiga' }, { url: imgRumion, name: 'Rumion' }, { url: imgScorpio, name: 'Scorpio' }], image: imgSuv },
        { id: 'tx3', name: 'Tempo Traveller', type: 'Group', pricePerKm: 6000, seats: 12, images: [imgTempo], image: imgTempo },
        { id: 'tx4', name: '4x4 Taxies', type: 'Off-Road', pricePerKm: 5500, seats: 4, images: [{ url: imgOffroad, name: 'Gurkha' }, { url: imgScorpion, name: 'Scorpio N' }, { url: imgForce, name: 'Force' }, { url: imgJimny, name: 'jimny' }], image: imgOffroad },
    ],
    bus: [
        { id: 'b1', name: 'Volvo A/C Semi Sleeper', type: 'Luxury', route: 'Delhi-Manali', price: 1200, images: [imgVolvoSemi], image: imgVolvoSemi },
        { id: 'b2', name: 'Volvo Multi-Axle', type: 'Premium', route: 'Delhi-Shimla', price: 1000, images: [imgVolvoMulti], image: imgVolvoMulti },
        { id: 'b3', name: 'Deluxe Pushback', type: 'Standard', route: 'Chandigarh-Manali', price: 800, images: [imgBusDeluxe], image: imgBusDeluxe },
        { id: 'b4', name: 'Sleeper Coach', type: 'Comfort', route: 'Delhi-Dharamshala', price: 1100, images: [imgBusSleeper], image: imgBusSleeper }
    ],
    flight: [
        { id: 'f1', name: 'Helicopter Joyride', type: 'Adventure', route: 'Manali Local', price: 4500, images: [imgHeli], image: imgHeli },
        { id: 'f2', name: 'Charter Flight', type: 'Luxury', route: 'Delhi-Kullu', price: 15000, images: [imgCharter], image: imgCharter }
    ],
    railway: [
        { id: 'r1', name: 'Toy Train', type: 'Heritage', route: 'Kalka-Shimla', price: 500, images: [imgToyTrain], image: imgToyTrain },
        { id: 'r2', name: 'Vande Bharat', type: 'Express', route: 'Delhi-Chandigarh', price: 1800, images: [imgVande], image: imgVande }
    ]
};
