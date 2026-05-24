import cowboyRibeyeUrl from '../assets/dishes/cowboy-ribeye.png';
import smokedRibsUrl from '../assets/dishes/smoked-ribs.png';
import prairieBurgerUrl from '../assets/dishes/prairie-burger.png';
import campfireChickenUrl from '../assets/dishes/campfire-chicken.png';
import skilletSalmonUrl from '../assets/dishes/skillet-salmon.png';
import type { MenuItem } from '../types/menu';

export const menuItems: MenuItem[] = [
  {
    id: 'cowboy-ribeye',
    name: '牛仔肋眼牛排',
    category: '炭火牛排',
    description: '厚切肋眼以海鹽乾式調味，炭火直烤後佐蒜香奶油與烤時蔬。',
    price: 1280,
    imageUrl: cowboyRibeyeUrl,
  },
  {
    id: 'smoked-ribs',
    name: '慢燻豬肋排',
    category: 'BBQ',
    description: '低溫慢燻六小時，刷上手工 BBQ 醬，肉質柔嫩並帶有甜辣煙燻香。',
    price: 980,
    imageUrl: smokedRibsUrl,
  },
  {
    id: 'prairie-burger',
    name: '草原起司漢堡',
    category: '漢堡',
    description: '手打牛肉排搭配焦糖洋蔥、切達起司與酸黃瓜，附香料薯塊。',
    price: 420,
    imageUrl: prairieBurgerUrl,
  },
  {
    id: 'campfire-chicken',
    name: '營火烤半雞',
    category: '爐烤',
    description: '迷迭香與煙燻紅椒醃製，外皮酥香，搭配檸檬肉汁與玉米泥。',
    price: 760,
    imageUrl: campfireChickenUrl,
  },
  {
    id: 'skillet-salmon',
    name: '鐵鍋鮭魚',
    category: '海鮮',
    description: '鮭魚煎至金黃，搭配酸豆奶油醬、烤蘆筍與馬鈴薯薄片。',
    price: 820,
    imageUrl: skilletSalmonUrl,
  },
];
