const products = [

  {
    id: 1,
    title: "شیائومی Redmi Note 14 4G ظرفیت 256GB",
    image: "https://www.technolife.com/image/small_product-TLP-76419_f1e2310c-8a01-47dc-8a9a-be4d02825825.png",
    category: "mobile",
    color: "مشکی",
    description: "گوشی شیائومی Redmi Note 14 با ظرفیت 256 گیگابایت، صفحه نمایش 6.67 اینچ AMOLED، پردازنده مدیاتک Helio G88، دوربین اصلی 64 مگاپیکسل، باتری 5000 میلی‌آمپر با شارژ سریع 33 وات. مناسب برای بازی و کارهای روزمره.",
    specs: {
      brand: "xiaomi",
      ram: "8GB", // تغییر key از rom به ram
      storage: "256GB",
      display: "6.67 inch AMOLED",
      processor: "MediaTek Helio G88",
      camera: "64MP",
      battery: "5000mAh",
      charging: "33W fast charging"
    },
    price: 26049000,
  },
  {
    id: 2,
    title: "سامسونگ Galaxy A07 4G ظرفیت 64GB",
    price: 13540000,
    image: "https://www.technolife.com/image/small_product-TLP-149347_2c8970bb-7042-436d-9834-d714ac88f20a.png",
    category: "mobile",
    color: "آبی",
    description: "گوشی سامسونگ Galaxy A07 با حافظه داخلی 64 گیگابایت، رم 4 گیگ، دوربین اصلی 48 مگاپیکسل و سلفی 8 مگاپیکسل، صفحه نمایش 6.5 اینچ LCD، باتری 5000 میلی‌آمپر. مناسب برای استفاده روزمره و برنامه‌های سبک.",
    specs: {
      brand: "sumsung",
      storage: "64GB",
      ram: "4GB",
      camera: "48MP",
      selfie_camera: "8MP",
      display: "6.5 inch LCD",
      battery: "5000mAh"
    }
  },
  {
    id: 3,
    title: "سامسونگ Galaxy S25 FE ظرفیت 256GB",
    price: 83600000,
    image: "https://www.technolife.com/image/small_product-TLP-165916_12725e0a-c3cb-4b9d-8aa1-99a0f7879bf6.png",
    category: "mobile",
    color: "نقره‌ای",
    description: "گوشی پرچمدار سامسونگ Galaxy S25 FE با ظرفیت 256 گیگابایت، صفحه نمایش 6.7 اینچ Dynamic AMOLED، پردازنده Snapdragon 8 Gen 2، دوربین اصلی 108 مگاپیکسل، باتری 4500 میلی‌آمپر، پشتیبانی از شارژ سریع 45 وات و 5G.",
    specs: {
      brand: "sumsung",
      storage: "256GB",
      ram: "12GB",
      display: "6.7 inch Dynamic AMOLED",
      processor: "Snapdragon 8 Gen 2",
      camera: "108MP",
      battery: "4500mAh",
      charging: "45W fast charging",
      network: "5G"
    }
  },
  {
    id: 4,
    title: "شیائومی Redmi A5 4G ظرفیت 128GB",
    price: 13499000,
    image: "https://www.technolife.com/image/small_product-TLP-107905_00329560-bda5-4c54-a197-0bfd36fc4f21.png",
    category: "mobile",
    color: "قرمز",
    description: "گوشی اقتصادی شیائومی Redmi A5 با حافظه 128 گیگابایت، صفحه نمایش 6.5 اینچ IPS LCD، دوربین اصلی 50 مگاپیکسل، باتری 4000 میلی‌آمپر، مناسب برای استفاده روزانه و شبکه‌های اجتماعی.",
    specs: {
      brand: "xiaomi",
      ram: "4GB",
      storage: "128GB",
      display: "6.5 inch IPS LCD",
      camera: "50MP",
      battery: "4000mAh"
    }
  },
  {
    id: 5,
    title: "سامسونگ Galaxy A17 4G ظرفیت 128GB",
    price: 22387000,
    image: "https://www.technolife.com/image/small_product-TLP-167564_177fff94-75e5-48b4-9bd5-9fcbbce8525e.png",
    category: "mobile",
    color: "مشکی",
    description: "گوشی میان‌رده سامسونگ Galaxy A17 با ظرفیت 128 گیگابایت و رم 6 گیگ، صفحه نمایش 6.6 اینچ TFT، دوربین چهارگانه با لنز اصلی 50 مگاپیکسل، باتری 5000 میلی‌آمپر با شارژ سریع 25 وات.",
    specs: {
      brand: "sumsung",
      storage: "128GB",
      ram: "6GB",
      display: "6.6 inch TFT",
      camera: "50MP",
      battery: "5000mAh",
      charging: "25W fast charging"
    }
  },
  {
    id: 6,
    title: "سامسونگ Galaxy A56 5G ظرفیت 256GB",
    price: 58990000,
    image: "https://www.technolife.com/image/small_product-TLP-99485_d7d9ce7c-5c49-4ccd-b5ec-50af994a2693.png",
    category: "mobile",
    color: "آبی",
    description: "گوشی سامسونگ Galaxy A56 5G با حافظه داخلی 256 گیگابایت، رم 8 گیگ، صفحه نمایش 6.7 اینچ Super AMOLED، دوربین اصلی 108 مگاپیکسل، باتری 5000 میلی‌آمپر، مناسب برای گیمینگ و شبکه 5G.",
    specs: {
      brand: "sumsung",
      storage: "256GB",
      ram: "8GB",
      display: "6.7 inch Super AMOLED",
      camera: "108MP",
      battery: "5000mAh",
      network: "5G"
    }
  },
  {
    id: 7,
    title: "پوکو C85 4G ظرفیت 256GB",
    price: 20099000,
    image: "https://www.technolife.com/image/small_product-TLP-166041_1de3f93a-9189-43fd-b113-95fc93808174.png",
    category: "mobile",
    color: "سفید",
    description: "گوشی پوکو C85 با حافظه 256 گیگابایت، پردازنده Snapdragon 480، صفحه نمایش 6.53 اینچ، دوربین اصلی 64 مگاپیکسل، باتری 5000 میلی‌آمپر، مناسب برای استفاده روزمره و برنامه‌های سبک.",
    specs: {
      brand: "xiaomi",
      ram: "8GB",
      storage: "256GB",
      processor: "Snapdragon 480",
      display: "6.53 inch",
      camera: "64MP",
      battery: "5000mAh"
    }
  },
  {
    id: 8,
    title: "شیائومی Redmi 13x ظرفیت 256GB",
    price: 21849000,
    image: "https://www.technolife.com/image/small_product-TLP-116168_4be23c30-1e2a-4bbb-92f3-7755e7ff3d63.png",
    category: "mobile",
    color: "مشکی",
    description: "گوشی شیائومی Redmi 13x با ظرفیت 256 گیگابایت، صفحه نمایش 6.6 اینچ AMOLED، دوربین 108 مگاپیکسل، باتری 5000 میلی‌آمپر، مناسب برای کاربری روزمره و بازی‌های سبک.",
    specs: {
      brand: "xiaomi",
      ram: "8GB",
      storage: "256GB",
      display: "6.6 inch AMOLED",
      camera: "108MP",
      battery: "5000mAh"
    }
  },
  {
    id: 9,
    title: "شیائومی Redmi Note 13 Pro",
    price: 24990000,
    image: "https://www.technolife.com/image/small_product-TLP-34602_34884039-b24e-40a6-919d-36da2196c99e.png",
    category: "mobile",
    color: "آبی",
    description: "گوشی شیائومی Redmi Note 13 Pro با صفحه نمایش 6.67 اینچ AMOLED، پردازنده Snapdragon 6 Gen1، دوربین اصلی 108 مگاپیکسل، باتری 5160 میلی‌آمپر و شارژ سریع 67 وات.",
    specs: {
      brand: "xiaomi",
      storage: "256GB",
      ram: "8GB",
      display: "6.67 inch AMOLED",
      processor: "Snapdragon 6 Gen1",
      camera: "108MP",
      battery: "5160mAh",
      charging: "67W fast charging"
    }
  },
  {
    id: 10,
    title: "سامسونگ Galaxy A34 5G ظرفیت 128GB",
    price: 31299000,
    image: "https://www.technolife.com/image/small_product-TLP-19092_04ad17cd-4e80-4f66-a443-8392b412ae38.png",
    category: "mobile",
    color: "صورتی",
    description: "گوشی سامسونگ Galaxy A34 5G با ظرفیت 128 گیگابایت و رم 6 گیگ، صفحه نمایش 6.6 اینچ AMOLED، دوربین 48 مگاپیکسل، باتری 5000 میلی‌آمپر، مناسب برای کاربری روزانه و شبکه 5G.",
    specs: {
      brand: "sumsung",
      storage: "128GB",
      ram: "6GB",
      display: "6.6 inch AMOLED",
      camera: "48MP",
      battery: "5000mAh",
      network: "5G"
    }
  },
  {
    id: 11,
    title: "آیفون 13 ظرفیت 128GB",
    price: 44990000,
    image: "https://www.technolife.com/image/small_product-TLP-70016_fc2c13ee-54eb-4c0d-809e-9791196bd624.png",
    category: "mobile",
    color: "مشکی",
    description: "آیفون 13 با پردازنده Apple A15 Bionic، صفحه نمایش Super Retina XDR، دوربین دوگانه 12 مگاپیکسل، باتری 3227 میلی‌آمپر و طراحی کلاسیک و مقاوم.",
    specs: {
      brand: "apple",
      storage: "128GB",
      ram: "6GB",
      processor: "Apple A15 Bionic",
      display: "Super Retina XDR",
      camera: "Dual 12MP",
      battery: "3227mAh"
    }
  },
  {
    id: 12,
    title: "آیفون 14 ظرفیت 256GB",
    price: 52000000,
    image: "https://www.technolife.com/image/small_product-TLP-7452_ed0c1b29-f82b-486d-8d7f-3c7a1c119d2d.png",
    category: "mobile",
    color: "سفید",
    description: "آیفون 14 با پردازنده Apple A15 Bionic، صفحه نمایش 6.1 اینچ Super Retina XDR، دوربین دوگانه 12 مگاپیکسل، حافظه 256 گیگابایت و باتری 3279 میلی‌آمپر.",
    specs: {
      brand: "apple",
      storage: "256GB",
      ram: "6GB",
      processor: "Apple A15 Bionic",
      display: "6.1 inch Super Retina XDR",
      camera: "Dual 12MP",
      battery: "3279mAh"
    }
  },
  {
    id: 13,
    title: "شیائومی Poco X7 Pro ظرفیت 256GB",
    price: 27199000,
    image: "https://www.technolife.com/image/small_product-TLP-75938_f2304aa5-dd3f-4243-9421-52a1af8484eb.png",
    category: "mobile",
    color: "قرمز",
    description: "پوکو X7 Pro با ظرفیت 256 گیگابایت، رم 8 گیگ، دوربین 108 مگاپیکسل، صفحه نمایش AMOLED 6.67 اینچ و باتری 5160 میلی‌آمپر، مناسب برای بازی و چندکاربره.",
    specs: {
      brand: "xiaomi",
      storage: "256GB",
      ram: "8GB",
      camera: "108MP",
      display: "6.67 inch AMOLED",
      battery: "5160mAh"
    }
  },
  {
    id: 14,
    title: "سامسونگ Galaxy S23 Ultra ظرفیت 512GB",
    price: 135000000,
    image: "https://www.technolife.com/image/small_product-TLP-15835_9e938c0f-388f-4d83-9051-d32b6c279d8e.png",
    category: "mobile",
    color: "مشکی",
    description: "پرچمدار سامسونگ Galaxy S23 Ultra با حافظه 512 گیگابایت، رم 12 گیگ، پردازنده Snapdragon 8 Gen2، صفحه نمایش 6.8 اینچ Dynamic AMOLED 2X، دوربین اصلی 200 مگاپیکسل و باتری 5000 میلی‌آمپر.",
    specs: {
      brand: "sumsung",
      storage: "512GB",
      ram: "12GB",
      processor: "Snapdragon 8 Gen2",
      display: "6.8 inch Dynamic AMOLED 2X",
      camera: "200MP",
      battery: "5000mAh"
    }
  },
  {
    id: 15,
    title: "شیائومی Redmi Note 12 Pro ظرفیت 256GB",
    price: 23990000,
    image: "https://www.technolife.com/image/small_product-TLP-14956_0be83d12-2e42-41d3-9573-642b8d391a51.png",
    category: "mobile",
    color: "آبی",
    description: "Redmi Note 12 Pro با حافظه 256 گیگابایت، رم 8 گیگ، دوربین 108 مگاپیکسل، صفحه نمایش AMOLED 6.67 اینچ و باتری 4500 میلی‌آمپر با شارژ سریع 67 وات.",
    specs: {
      brand: "xiaomi",
      storage: "256GB",
      ram: "8GB",
      camera: "108MP",
      display: "6.67 inch AMOLED",
      battery: "4500mAh",
      charging: "67W fast charging"
    }
  },
  {
    id: 16,
    title: "وان‌پلاس Nord CE 3 ظرفیت 256GB",
    price: 27000000,
    image: "https://www.technolife.com/image/small_product-TLP-3491_5e4e3f97-f2b0-4257-9dc6-a9eaee33413c.png",
    category: "mobile",
    color: "خاکستری",
    description: "وان‌پلاس Nord CE 3 با حافظه 256 گیگابایت، صفحه نمایش AMOLED 6.7 اینچ، دوربین اصلی 64 مگاپیکسل، باتری 4500 میلی‌آمپر و شارژ سریع 33 وات، مناسب برای کاربری روزانه و بازی‌های سبک.",
    specs: {
      brand: "oneplus",
      storage: "256GB",
      ram: "8GB",
      display: "6.7 inch AMOLED",
      camera: "64MP",
      battery: "4500mAh",
      charging: "33W fast charging"
    }
  },
  {
    id: "17",
    title: "لپ تاپ 15 اینچی ایسوس مدل Vivobook Go 15 E1504GA - A",
    price: 20500000,
    image: "https://dkstatics-public.digikala.com/digikala-products/3fe318188a27c7941af723817bd8cc631d9ca90a_1713162171.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "مشکی",
    description: "لپ تاپ ایسوس Vivobook Go 15 با صفحه نمایش 15.6 اینچ، پردازنده Intel Core i3 نسل 13، حافظه 256 گیگابایت SSD و 8 گیگابایت رم DDR4. مناسب برای کارهای روزمره، دانشجویی و مولتی‌مدیا.",
    specs: {
      brand: "asus",
      cpu: "Intel Core i3 13th Gen",
      ram: "8GB DDR4",
      storage: "256GB SSD",
      display: "15.6 inch",
      graphics: "Intel UHD Graphics"
    }
  },
  {
    id: "18",
    title: "لپ تاپ 15.6 اینچی ایسوس مدل Zenbook UM5302B - A",
    price: 46000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/119590598.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "خاکستری",
    description: "لپ تاپ ایسوس Zenbook UM5302B با صفحه نمایش 15.6 اینچ OLED، پردازنده AMD Ryzen 7، حافظه 1 ترابایت SSD و 16 گیگابایت رم. طراحی باریک و سبک، ایده‌آل برای حرفه‌ای‌ها و کارهای گرافیکی.",
    specs: {
      brand: "asus",
      cpu: "AMD Ryzen 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6 inch OLED",
      graphics: "AMD Radeon Graphics"
    }
  },
  {
    id: "19",
    title: "لپ تاپ 14 اینچی اچ پی مدل Victus 14-e0000nx",
    price: 40500000,
    image: "https://dkstatics-public.digikala.com/digikala-products/3fa2f8c8147bb26ccf0b20d9f5e128fa0319e486_1754224957.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "مشکی",
    description: "لپ تاپ گیمینگ اچ پی Victus 14 با صفحه نمایش 14 اینچ، پردازنده Intel Core i5 نسل 13، کارت گرافیک NVIDIA GeForce RTX 3050، حافظه 512 گیگابایت SSD و 16 گیگابایت رم. مناسب برای بازی و کارهای سنگین.",
    specs: {
      brand: "hp",
      cpu: "Intel Core i5 13th Gen",
      ram: "16GB",
      storage: "512GB SSD",
      display: "14 inch",
      graphics: "NVIDIA GeForce RTX 3050"
    }
  },
  {
    id: "20",
    title: "لپ تاپ 15.6 اینچی لنوو مدل IdeaPad Slim 3 15IAU7",
    price: 27200000,
    image: "https://dkstatics-public.digikala.com/digikala-products/3db2a707da9e7666eeb1ce1e4325a20d1669a990_1710099218.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "خاکستری",
    description: "لپ تاپ لنوو IdeaPad Slim 3 با صفحه نمایش 15.6 اینچ، پردازنده Intel Core i5 نسل 12، حافظه 512 گیگابایت SSD و 8 گیگابایت رم. طراحی سبک و اقتصادی، مناسب برای دانشجویان و کاربران خانگی.",
    specs: {
      brand: "lenovo",
      cpu: "Intel Core i5 12th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "15.6 inch",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "21",
    title: "لپ تاپ 13.3 اینچی اپل مدل MacBook Air M2 2022",
    price: 58500000,
    image: "https://dkstatics-public.digikala.com/digikala-products/ea5e21a40832914b8f3f8490b89fcb94596485d9_1754248983.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "نقره‌ای",
    description: "مک‌بوک ایر اپل با تراشه M2، صفحه نمایش 13.6 اینچ Liquid Retina، حافظه 256 گیگابایت SSD و 8 گیگابایت رم. طراحی فوق‌العاده باریک و سبک، عمر باتری طولانی، ایده‌آل برای تولید محتوا و کارهای روزمره.",
    specs: {
      brand: "apple",
      cpu: "Apple M2",
      ram: "8GB",
      storage: "256GB SSD",
      display: "13.6 inch Liquid Retina",
      graphics: "Integrated 8-core GPU"
    }
  },
  {
    id: "22",
    title: "لپ تاپ 15.6 اینچی ایسوس مدل VivoBook 15 X515EA - B",
    price: 25000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/c67adf4538f9074b74c1f1e8522da449c50f8b34_1706528860.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "نقره‌ای",
    description: "لپ تاپ ایسوس VivoBook 15 با صفحه نمایش 15.6 اینچ، پردازنده Intel Core i5 نسل 11، حافظه 512 گیگابایت SSD و 8 گیگابایت رم. طراحی مدرن و سبک، مناسب برای استفاده روزمره و دانشجویی.",
    specs: {
      brand: "asus",
      cpu: "Intel Core i5 11th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "15.6 inch",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "23",
    title: "لپ تاپ 14 اینچی ایسوس مدل VivoBook 14 X415EA - B",
    price: 23500000,
    image: "https://dkstatics-public.digikala.com/digikala-products/1bb4ed6c40e6c7a6094891b62c748f87e7eac6d0_1669709033.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "نقره‌ای",
    description: "لپ تاپ ایسوس VivoBook 14 با صفحه نمایش 14 اینچ، پردازنده Intel Core i5 نسل 11، حافظه 512 گیگابایت SSD و 8 گیگابایت رم. طراحی جمع‌وجور و سبک، مناسب برای حمل و نقل و کارهای دانشجویی.",
    specs: {
      brand: "asus",
      cpu: "Intel Core i5 11th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "14 inch",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "24",
    title: "لپ تاپ 15.6 اینچی اچ پی مدل Pavilion 15-eg2000ne",
    price: 38000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/93e0a334ab45d32209fd5ba40208998873afe035_1672072769.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "نقره‌ای",
    description: "لپ تاپ اچ پی Pavilion 15 با صفحه نمایش 15.6 اینچ، پردازنده Intel Core i7 نسل 12، حافظه 1 ترابایت SSD و 16 گیگابایت رم. طراحی زیبا و عملکرد قوی، مناسب برای کارهای حرفه‌ای و مالتی‌مدیا.",
    specs: {
      brand: "hp",
      cpu: "Intel Core i7 12th Gen",
      ram: "16GB",
      storage: "1TB SSD",
      display: "15.6 inch",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "25",
    title: "لپ تاپ 14 اینچی ایسوس مدل Zenbook 14 OLED UX3402ZA - A",
    price: 55000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/7978f026c1a633b33adb587a3f7df805b7359181_1686999151.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "سبز",
    description: "لپ تاپ ایسوس Zenbook 14 OLED با صفحه نمایش 14 اینچ OLED، پردازنده Intel Core i7 نسل 12، حافظه 1 ترابایت SSD و 16 گیگابایت رم. طراحی فوق‌العاده باریک، سبک و قدرتمند با نمایشگر خیره‌کننده OLED.",
    specs: {
      brand: "asus",
      cpu: "Intel Core i7 12th Gen",
      ram: "16GB",
      storage: "1TB SSD",
      display: "14 inch OLED",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "26",
    title: "لپ تاپ 15.6 اینچی ایسوس مدل ROG Strix SCAR 15 G533ZW - A",
    price: 95000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/751f4878ea4307cccb75f6cc386027cb22e7a6da_1683973109.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "مشکی",
    description: "لپ تاپ گیمینگ ایسوس ROG Strix SCAR 15 با صفحه نمایش 15.6 اینچ 300Hz، پردازنده Intel Core i9 نسل 12، کارت گرافیک NVIDIA GeForce RTX 3070 Ti، حافظه 1 ترابایت SSD و 32 گیگابایت رم. نهایت قدرت برای گیمرهای حرفه‌ای.",
    specs: {
      brand: "asus",
      cpu: "Intel Core i9 12th Gen",
      ram: "32GB",
      storage: "1TB SSD",
      display: "15.6 inch 300Hz",
      graphics: "NVIDIA GeForce RTX 3070 Ti"
    }
  },
  {
    id: "27",
    title: "لپ تاپ 13.5 اینچی مایکروسافت مدل Surface Laptop 5",
    price: 65000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/2e0bbdd24abaf2c7553c76154ab7bc3102171c95_1755771081.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "سبز",
    description: "لپ تاپ مایکروسافت Surface Laptop 5 با صفحه نمایش 13.5 اینچ PixelSense، پردازنده Intel Core i5 نسل 12، حافظه 512 گیگابایت SSD و 8 گیگابایت رم. طراحی زیبا و مینیمال، تجربه کاربری عالی ویندوز.",
    specs: {
      brand: "microsoft",
      cpu: "Intel Core i5 12th Gen",
      ram: "8GB",
      storage: "512GB SSD",
      display: "13.5 inch PixelSense",
      graphics: "Intel Iris Xe Graphics"
    }
  },
  {
    id: "28",
    title: "لپ تاپ 16.1 اینچی اچ پی مدل Victus 16-e1016ne",
    price: 52000000,
    image: "https://dkstatics-public.digikala.com/digikala-products/5112f08ea10e523a64430358a56395417cedc5e0_1727857820.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90",
    category: "laptop",
    color: "مشکی",
    descriptio: "لپ تاپ گیمینگ اچ پی Victus 16 با صفحه نمایش 16.1 اینچ، پردازنده AMD Ryzen 7، کارت گرافیک NVIDIA GeForce RTX 3060، حافظه 1 ترابایت SSD و 16 گیگابایت رم. عملکرد قدرتمند برای بازی و کارهای گرافیکی.",
    specs: {
      brand: "hp",
      cpu: "AMD Ryzen 7",
      ram: "16GB",
      storage: "1TB SSD",
      display: "16.1 inch",
      graphics: "NVIDIA GeForce RTX 3060"
    }
  },
  {
    id: 29,
    title: "ساعت هوشمند Apple Watch Series 9",
    price: 21900000,
    image: "https://www.technolife.com/image/small_product-TLP-165975_aef2587a-f489-49b5-97f8-b2913869dcea.png",
    category: "smartwatch",
    color: "مشکی",
    description: "اپل واچ سری 9 با صفحه نمایش Retina همیشه روشن، سنسور ECG، سنجش اکسیژن خون، GPS داخلی و سازگاری کامل با iOS؛ گزینه‌ای حرفه‌ای برای پایش سلامت و ارتباطات.",
    specs: {
      brand: "Apple",

    }
  },
  {
    id: 30,
    title: "ساعت هوشمند Samsung Galaxy Watch 6",
    price: 15900000,
    image: "https://www.technolife.com/image/small_product-TLP-25181_cb87a513-e7da-4329-8b4d-6f7dcd3d9fd3.png",
    category: "smartwatch",
    color: "نقره‌ای",
    description: "گلکسی واچ 6 با صفحه AMOLED، سنسور ضربان قلب دقیق، GPS و مقاومت در برابر آب؛ مناسب ورزش و زندگی روزمره.",
    specs: {
      brand: "Samsung",

    }
  },
  {
    id: 31,
    title: "ساعت هوشمند Xiaomi Mi Watch S1",
    price: 6800000,
    image: "https://www.technolife.com/image/small_product-TLP-3534_ad957f27-cd6d-441c-ba99-786ce5d40abc.png",
    category: "smartwatch",
    color: "آبی",
    description: "شیائومی Mi Watch S1 با صفحه AMOLED 1.43 اینچی، بیش از 117 حالت ورزشی، GPS داخلی و سنسورهای سلامتی؛ مناسب استفاده روزمره و ورزشی.",
    specs: {
      brand: "Xiaomi",

    }
  },
  {
    id: 32,
    title: "ساعت هوشمند Amazfit GTS 2",
    price: 5500000,
    image: "https://www.technolife.com/image/small_product-TLP-165671_3202ebd4-8446-48dc-9293-11e2a21cd2a4.png",
    category: "smartwatch",
    color: "طلایی",
    description: "آمازفیت GTS 2 با صفحه مربعی AMOLED، GPS دقیق، سنجش ضربان قلب، اکسیژن خون و بلوتوث؛ سبک و کارا برای پیگیری سلامت.",
    specs: {
      brand: "Amazfit",

    }
  },
  {
    id: 33,
    title: "ساعت هوشمند Garmin Venu 2",
    price: 11900000,
    image: "https://www.technolife.com/image/small_product-TLP-73630_92d0046b-5b36-47b4-93ee-18d7c1558095.png",
    category: "smartwatch",
    color: "مشکی",
    description: "گارمین Venu 2 با GPS قوی، سنسورهای پیشرفته تمرین، تحلیل خواب و صفحه AMOLED؛ مناسب ورزشکاران و فعالیت‌های حرفه‌ای.",
    specs: {
      brand: "Garmin",

    }
  },
  {
    id: 34,
    title: "ساعت هوشمند Fitbit Versa 3",
    price: 7800000,
    image: "https://www.technolife.com/image/small_product-TLP-36136_608e86d0-e734-4dac-9536-f8f7c54ef279.png",
    category: "smartwatch",
    color: "رزگلد",
    description: "فیت‌بیت Versa 3 با GPS داخلی، ردیابی ضربان قلب، خواب و چربی‌سوزی؛ مناسب سبک زندگی سالم و پایش روزانه فعالیت‌ها.",
    specs: {
      brand: "Fitbit",

    }
  },
  {
    id: 35,
    title: "ساعت هوشمند Huawei Watch GT 3",
    price: 8900000,
    image: "https://www.technolife.com/image/small_product-TLP-111211_56c9df59-ac4d-4ae8-b5dd-ceea8728453e.png",
    category: "smartwatch",
    color: "نقره‌ای",
    description: "هوآوی Watch GT 3 با طراحی کلاسیک، صفحه AMOLED، سنسور سلامت پیشرفته، GPS و عمر باتری طولانی؛ خوش‌ظاهر و کاربردی.",
    specs: {
      brand: "Huawei",

    }
  },
  {
    id: 36,
    title: "ساعت هوشمند OnePlus Watch",
    price: 7200000,
    image: "https://www.technolife.com/image/small_product-TLP-62935_a425b2c8-a60e-4b70-98d7-50bf43578b63.png",
    category: "smartwatch",
    color: "مشکی",
    description: "وان‌پلاس واچ با قابلیت پایش خواب، ضربان قلب، GPS و اتصال بلوتوث؛ نمایش اعلان‌ها و مدیریت موسیقی را پشتیبانی می‌کند.",
    specs: {
      brand: "OnePlus",

    }
  },
  {
    id: 37,
    title: "ساعت هوشمند Realme Watch 3 Pro",
    price: 4300000,
    image: "https://www.technolife.com/image/small_product-TLP-50288_d97c2d56-5293-4f12-a3fd-792de151fec2.png",
    category: "smartwatch",
    color: "خاکستری",
    description: "ریلمی واچ 3 پرو با صفحه بزرگ، بیش از 100 حالت ورزشی، GPS داخلی و سنسورهای سلامتی؛ برای استفاده روزمره و ورزش مناسب.", specs: {
      brand: "Fossil",

    }
  },
  {
    id: 38,
    title: "ساعت هوشمند Fossil Gen 6",
    price: 9900000,
    image: "https://www.technolife.com/image/small_product-TLP-240671_c41dabd8-43c1-46f2-9aac-56c8195c8bee.png",
    category: "smartwatch",
    color: "مشکی",
    description: "فسیل Gen 6 با WearOS، سنسورهای متعدد سلامتی، پشتیبانی از برنامه‌های جانبی و طراحی کلاسیک؛ استایل و هوشمندی همزمان.",
    specs: {
      brand: "Fossil",

    }
  },
  {
    id: 39,
    title: "ساعت هوشمند Apple Watch SE",
    price: 10500000,
    image: "https://www.technolife.com/image/small_product-TLP-73630_92d0046b-5b36-47b4-93ee-18d7c1558095.png",
    category: "smartwatch",
    color: "سفید",
    description: "اپل واچ SE نسخه اقتصادی با امکانات کلیدی مانند GPS، اعلان‌ها و پایش سلامت پایه؛ انتخاب عالی برای کاربر iOS.",
    specs: {
      brand: "Apple",

    }
  },
  {
    id: 40,
    title: "ساعت هوشمند Samsung Galaxy Watch Active 2",
    price: 8900000,
    image: "https://www.technolife.com/image/small_product-TLP-136041_20cbf60a-729f-11f0-bea5-17f082fe705a.png",
    category: "smartwatch",
    color: "نقره‌ای",
    description: "گلکسی واچ Active 2 با طراحی سبک، ضربان قلب، GPS و ردیابی فعالیت‌های ورزشی؛ مناسب سبک زندگی فعال و روزمره.",
    specs: {
      brand: "Samsung",

    }
  },
  {
    id: 41,
    title: 'یخچال فریزر ساید بای ساید 29 فوت دوو مدل SXi20-11S',
    category: 'homeware',
    price: 300000000,
    image: 'https://dkstatics-public.digikala.com/digikala-products/1b6efefc6ccdd303ee0b401a9818eb264804ceab_1752562896.jpg?x-oss-process=image/resize,m_lfit,h_800,w_800/format,webp/quality,q_90',
    description: 'یخچال فریزر ساید بای ساید دوو مدل SXi20-11S با گنجایش ۲۹ فوت، نماینده‌ای برجسته از نسل جدید لوازم خانگی هوشمند و کارآمد است',
  }


];
export default products
