const pizzaData = [
  { month: "Jan", revenue: 1800, category: "Classic", sales: 150, pizza_name: "The Big Meat Pizza" },
  { month: "Jan", revenue: 2941.5, category: "Classic", sales: 190, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Jan", revenue: 2539.4, category: "Classic", sales: 129, pizza_name: "The Greek Pizza" },
  { month: "Jan", revenue: 2442.75, category: "Classic", sales: 185, pizza_name: "The Hawaiian Pizza" },
  { month: "Jan", revenue: 2153, category: "Classic", sales: 126, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Jan", revenue: 2306.5, category: "Classic", sales: 136, pizza_name: "The Napolitana Pizza" },
  { month: "Jan", revenue: 3001.25, category: "Classic", sales: 239, pizza_name: "The Pepperoni Pizza" },
  { month: "Jan", revenue: 1435, category: "Classic", sales: 102, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Jan", revenue: 3770.25, category: "Chicken", sales: 211, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Jan", revenue: 3471.5, category: "Chicken", sales: 202, pizza_name: "The Thai Chicken Pizza" },
  { month: "Jan", revenue: 1456.5, category: "Chicken", sales: 86, pizza_name: "The California Chicken Pizza" },
  { month: "Jan", revenue: 1337.75, category: "Chicken", sales: 77, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Jan", revenue: 2495.5, category: "Chicken", sales: 138, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Jan", revenue: 3657.25, category: "Chicken", sales: 199, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Jan", revenue: 827.75, category: "Supreme", sales: 35, pizza_name: "The Brie Carre Pizza" },
  { month: "Jan", revenue: 1156.75, category: "Supreme", sales: 67, pizza_name: "The Calabrese Pizza" },
  { month: "Jan", revenue: 2954.75, category: "Supreme", sales: 167, pizza_name: "The Italian Supreme Pizza" },
  { month: "Jan", revenue: 2342.25, category: "Supreme", sales: 131, pizza_name: "The Pepper Salami Pizza" },
  { month: "Jan", revenue: 2218, category: "Supreme", sales: 134, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Jan", revenue: 2987.75, category: "Supreme", sales: 191, pizza_name: "The Sicilian Pizza" },
  { month: "Jan", revenue: 1323.5, category: "Supreme", sales: 79, pizza_name: "The Soppressata Pizza" },
  { month: "Jan", revenue: 2762, category: "Supreme", sales: 153, pizza_name: "The Spicy Italian Pizza" },
  { month: "Jan", revenue: 1357, category: "Supreme", sales: 87, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Jan", revenue: 2553, category: "Veggie", sales: 138, pizza_name: "The Five Cheese Pizza" },
  { month: "Jan", revenue: 2671.65, category: "Veggie", sales: 159, pizza_name: "The Four Cheese Pizza" },
  { month: "Jan", revenue: 1065.5, category: "Veggie", sales: 75, pizza_name: "The Green Garden Pizza" },
  { month: "Jan", revenue: 1653.5, category: "Veggie", sales: 100, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Jan", revenue: 1147.5, category: "Veggie", sales: 68, pizza_name: "The Mediterranean Pizza" },
  { month: "Jan", revenue: 2358.25, category: "Veggie", sales: 132, pizza_name: "The Mexicana Pizza" },
  { month: "Jan", revenue: 2047.25, category: "Veggie", sales: 126, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Jan", revenue: 1269.25, category: "Veggie", sales: 77, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Jan", revenue: 2289.5, category: "Veggie", sales: 143, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Feb", revenue: 1812, category: "Classic", sales: 151, pizza_name: "The Big Meat Pizza" },
  { month: "Feb", revenue: 2705, category: "Classic", sales: 173, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Feb", revenue: 2112.35, category: "Classic", sales: 105, pizza_name: "The Greek Pizza" },
  { month: "Feb", revenue: 2633, category: "Classic", sales: 198, pizza_name: "The Hawaiian Pizza" },
  { month: "Feb", revenue: 2079, category: "Classic", sales: 121, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Feb", revenue: 1910.5, category: "Classic", sales: 113, pizza_name: "The Napolitana Pizza" },
  { month: "Feb", revenue: 2554.25, category: "Classic", sales: 205, pizza_name: "The Pepperoni Pizza" },
  { month: "Feb", revenue: 1530, category: "Classic", sales: 112, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Feb", revenue: 3416.75, category: "Chicken", sales: 193, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Feb", revenue: 3537, category: "Chicken", sales: 204, pizza_name: "The California Chicken Pizza" },
  { month: "Feb", revenue: 1267.5, category: "Chicken", sales: 74, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Feb", revenue: 1433.5, category: "Chicken", sales: 82, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Feb", revenue: 2804.25, category: "Chicken", sales: 155, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Feb", revenue: 3009.25, category: "Chicken", sales: 167, pizza_name: "The Thai Chicken Pizza" },
  { month: "Feb", revenue: 1040.6, category: "Supreme", sales: 44, pizza_name: "The Brie Carre Pizza" },
  { month: "Feb", revenue: 1461.5, category: "Supreme", sales: 86, pizza_name: "The Calabrese Pizza" },
  { month: "Feb", revenue: 2555.25, category: "Supreme", sales: 142, pizza_name: "The Italian Supreme Pizza" },
  { month: "Feb", revenue: 1862.25, category: "Supreme", sales: 108, pizza_name: "The Pepper Salami Pizza" },
  { month: "Feb", revenue: 2005.75, category: "Supreme", sales: 123, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Feb", revenue: 2560, category: "Supreme", sales: 160, pizza_name: "The Sicilian Pizza" },
  { month: "Feb", revenue: 1289.25, category: "Supreme", sales: 76, pizza_name: "The Soppressata Pizza" },
  { month: "Feb", revenue: 2646.25, category: "Supreme", sales: 144, pizza_name: "The Spicy Italian Pizza" },
  { month: "Feb", revenue: 1298, category: "Supreme", sales: 81, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Feb", revenue: 2090.5, category: "Veggie", sales: 113, pizza_name: "The Five Cheese Pizza" },
  { month: "Feb", revenue: 2734.4, category: "Veggie", sales: 160, pizza_name: "The Four Cheese Pizza" },
  { month: "Feb", revenue: 1226.5, category: "Veggie", sales: 88, pizza_name: "The Green Garden Pizza" },
  { month: "Feb", revenue: 1396.5, category: "Veggie", sales: 87, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Feb", revenue: 1083.5, category: "Veggie", sales: 65, pizza_name: "The Mediterranean Pizza" },
  { month: "Feb", revenue: 1915.5, category: "Veggie", sales: 107, pizza_name: "The Mexicana Pizza" },
  { month: "Feb", revenue: 1695.25, category: "Veggie", sales: 108, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Feb", revenue: 1211, category: "Veggie", sales: 75, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Feb", revenue: 2283.25, category: "Veggie", sales: 141, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Mar", revenue: 2112, category: "Classic", sales: 176, pizza_name: "The Big Meat Pizza" },
  { month: "Mar", revenue: 3168, category: "Classic", sales: 204, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Mar", revenue: 2189.85, category: "Classic", sales: 110, pizza_name: "The Greek Pizza" },
  { month: "Mar", revenue: 2878.5, category: "Classic", sales: 217, pizza_name: "The Hawaiian Pizza" },
  { month: "Mar", revenue: 2084.5, category: "Classic", sales: 118, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Mar", revenue: 1774, category: "Classic", sales: 108, pizza_name: "The Napolitana Pizza" },
  { month: "Mar", revenue: 2323.75, category: "Classic", sales: 187, pizza_name: "The Pepperoni Pizza" },
  { month: "Mar", revenue: 1586, category: "Classic", sales: 116, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Mar", revenue: 4049.25, category: "Chicken", sales: 231, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Mar", revenue: 3457.5, category: "Chicken", sales: 194, pizza_name: "The California Chicken Pizza" },
  { month: "Mar", revenue: 1779, category: "Chicken", sales: 100, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Mar", revenue: 1340.75, category: "Chicken", sales: 81, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Mar", revenue: 3155.25, category: "Chicken", sales: 175, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Mar", revenue: 3843.75, category: "Chicken", sales: 213, pizza_name: "The Thai Chicken Pizza" },
  { month: "Mar", revenue: 1087.9, category: "Supreme", sales: 46, pizza_name: "The Brie Carre Pizza" },
  { month: "Mar", revenue: 1108.25, category: "Supreme", sales: 65, pizza_name: "The Calabrese Pizza" },
  { month: "Mar", revenue: 2665, category: "Supreme", sales: 152, pizza_name: "The Italian Supreme Pizza" },
  { month: "Mar", revenue: 2184.5, category: "Supreme", sales: 123, pizza_name: "The Pepper Salami Pizza" },
  { month: "Mar", revenue: 2137.25, category: "Supreme", sales: 127, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Mar", revenue: 2442.75, category: "Supreme", sales: 155, pizza_name: "The Sicilian Pizza" },
  { month: "Mar", revenue: 1335, category: "Supreme", sales: 78, pizza_name: "The Soppressata Pizza" },
  { month: "Mar", revenue: 3205.75, category: "Supreme", sales: 174, pizza_name: "The Spicy Italian Pizza" },
  { month: "Mar", revenue: 1153.25, category: "Supreme", sales: 71, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Mar", revenue: 2312.5, category: "Veggie", sales: 125, pizza_name: "The Five Cheese Pizza" },
  { month: "Mar", revenue: 2811.35, category: "Veggie", sales: 165, pizza_name: "The Four Cheese Pizza" },
  { month: "Mar", revenue: 1262.75, category: "Veggie", sales: 88, pizza_name: "The Green Garden Pizza" },
  { month: "Mar", revenue: 1397.25, category: "Veggie", sales: 87, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Mar", revenue: 1301, category: "Veggie", sales: 78, pizza_name: "The Mediterranean Pizza" },
  { month: "Mar", revenue: 2388.75, category: "Veggie", sales: 130, pizza_name: "The Mexicana Pizza" },
  { month: "Mar", revenue: 2146.25, category: "Veggie", sales: 137, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Mar", revenue: 1513.75, category: "Veggie", sales: 92, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Mar", revenue: 2201.75, category: "Veggie", sales: 138, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Apr", revenue: 1668, category: "Classic", sales: 139, pizza_name: "The Big Meat Pizza" },
  { month: "Apr", revenue: 3342.5, category: "Classic", sales: 216, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Apr", revenue: 3088.3, category: "Classic", sales: 150, pizza_name: "The Greek Pizza" },
  { month: "Apr", revenue: 2867.75, category: "Classic", sales: 219, pizza_name: "The Hawaiian Pizza" },
  { month: "Apr", revenue: 2260, category: "Classic", sales: 129, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Apr", revenue: 1929.5, category: "Classic", sales: 119, pizza_name: "The Napolitana Pizza" },
  { month: "Apr", revenue: 2112.75, category: "Classic", sales: 171, pizza_name: "The Pepperoni Pizza" },
  { month: "Apr", revenue: 1548, category: "Classic", sales: 110, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Apr", revenue: 3788.5, category: "Chicken", sales: 214, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Apr", revenue: 3092, category: "Chicken", sales: 176, pizza_name: "The California Chicken Pizza" },
  { month: "Apr", revenue: 1259.5, category: "Chicken", sales: 74, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Apr", revenue: 1550.75, category: "Chicken", sales: 89, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Apr", revenue: 3096.25, category: "Chicken", sales: 171, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Apr", revenue: 3686, category: "Chicken", sales: 200, pizza_name: "The Thai Chicken Pizza" },
  { month: "Apr", revenue: 756.8, category: "Supreme", sales: 32, pizza_name: "The Brie Carre Pizza" },
  { month: "Apr", revenue: 1380.75, category: "Supreme", sales: 83, pizza_name: "The Calabrese Pizza" },
  { month: "Apr", revenue: 3079.5, category: "Supreme", sales: 172, pizza_name: "The Italian Supreme Pizza" },
  { month: "Apr", revenue: 2362.75, category: "Supreme", sales: 131, pizza_name: "The Pepper Salami Pizza" },
  { month: "Apr", revenue: 1789.25, category: "Supreme", sales: 109, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Apr", revenue: 2434.75, category: "Supreme", sales: 155, pizza_name: "The Sicilian Pizza" },
  { month: "Apr", revenue: 1638.5, category: "Supreme", sales: 94, pizza_name: "The Soppressata Pizza" },
  { month: "Apr", revenue: 2758.25, category: "Supreme", sales: 152, pizza_name: "The Spicy Italian Pizza" },
  { month: "Apr", revenue: 1443, category: "Supreme", sales: 85, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Apr", revenue: 1979.5, category: "Veggie", sales: 107, pizza_name: "The Five Cheese Pizza" },
  { month: "Apr", revenue: 2744.7, category: "Veggie", sales: 162, pizza_name: "The Four Cheese Pizza" },
  { month: "Apr", revenue: 1145.75, category: "Veggie", sales: 82, pizza_name: "The Green Garden Pizza" },
  { month: "Apr", revenue: 1404.75, category: "Veggie", sales: 87, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Apr", revenue: 1246, category: "Veggie", sales: 79, pizza_name: "The Mediterranean Pizza" },
  { month: "Apr", revenue: 2396, category: "Veggie", sales: 130, pizza_name: "The Mexicana Pizza" },
  { month: "Apr", revenue: 1878.25, category: "Veggie", sales: 120, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Apr", revenue: 913.25, category: "Veggie", sales: 60, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Apr", revenue: 2095.25, category: "Veggie", sales: 134, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "May", revenue: 2280, category: "Classic", sales: 190, pizza_name: "The Big Meat Pizza" },
  { month: "May", revenue: 3444, category: "Classic", sales: 218, pizza_name: "The Classic Deluxe Pizza" },
  { month: "May", revenue: 2488.35, category: "Classic", sales: 123, pizza_name: "The Greek Pizza" },
  { month: "May", revenue: 2688, category: "Classic", sales: 198, pizza_name: "The Hawaiian Pizza" },
  { month: "May", revenue: 2018.5, category: "Classic", sales: 118, pizza_name: "The Italian Capocollo Pizza" },
  { month: "May", revenue: 1846.5, category: "Classic", sales: 116, pizza_name: "The Napolitana Pizza" },
  { month: "May", revenue: 2998.75, category: "Classic", sales: 241, pizza_name: "The Pepperoni Pizza" },
  { month: "May", revenue: 1659, category: "Classic", sales: 120, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "May", revenue: 3953.5, category: "Chicken", sales: 226, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "May", revenue: 3561.25, category: "Chicken", sales: 199, pizza_name: "The California Chicken Pizza" },
  { month: "May", revenue: 1439.75, category: "Chicken", sales: 85, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "May", revenue: 1379.25, category: "Chicken", sales: 79, pizza_name: "The Chicken Pesto Pizza" },
  { month: "May", revenue: 2860.25, category: "Chicken", sales: 155, pizza_name: "The Southwest Chicken Pizza" },
  { month: "May", revenue: 3558.25, category: "Chicken", sales: 195, pizza_name: "The Thai Chicken Pizza" },
  { month: "May", revenue: 1087.9, category: "Supreme", sales: 46, pizza_name: "The Brie Carre Pizza" },
  { month: "May", revenue: 1393, category: "Supreme", sales: 84, pizza_name: "The Calabrese Pizza" },
  { month: "May", revenue: 3142.25, category: "Supreme", sales: 176, pizza_name: "The Italian Supreme Pizza" },
  { month: "May", revenue: 2056, category: "Supreme", sales: 115, pizza_name: "The Pepper Salami Pizza" },
  { month: "May", revenue: 1886.5, category: "Supreme", sales: 114, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "May", revenue: 2433.5, category: "Supreme", sales: 150, pizza_name: "The Sicilian Pizza" },
  { month: "May", revenue: 1505, category: "Supreme", sales: 87, pizza_name: "The Soppressata Pizza" },
  { month: "May", revenue: 3430.75, category: "Supreme", sales: 188, pizza_name: "The Spicy Italian Pizza" },
  { month: "May", revenue: 1380.75, category: "Supreme", sales: 85, pizza_name: "The Spinach Supreme Pizza" },
  { month: "May", revenue: 2294, category: "Veggie", sales: 124, pizza_name: "The Five Cheese Pizza" },
  { month: "May", revenue: 3052.5, category: "Veggie", sales: 182, pizza_name: "The Four Cheese Pizza" },
  { month: "May", revenue: 1258.25, category: "Veggie", sales: 91, pizza_name: "The Green Garden Pizza" },
  { month: "May", revenue: 1425.25, category: "Veggie", sales: 87, pizza_name: "The Italian Vegetables Pizza" },
  { month: "May", revenue: 1500, category: "Veggie", sales: 92, pizza_name: "The Mediterranean Pizza" },
  { month: "May", revenue: 1879.75, category: "Veggie", sales: 104, pizza_name: "The Mexicana Pizza" },
  { month: "May", revenue: 2231.75, category: "Veggie", sales: 137, pizza_name: "The Spinach and Feta Pizza" },
  { month: "May", revenue: 1551.25, category: "Veggie", sales: 94, pizza_name: "The Spinach Pesto Pizza" },
  { month: "May", revenue: 1719, category: "Veggie", sales: 109, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Jun", revenue: 1668, category: "Classic", sales: 139, pizza_name: "The Big Meat Pizza" },
  { month: "Jun", revenue: 3029, category: "Classic", sales: 197, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Jun", revenue: 2394.9, category: "Classic", sales: 115, pizza_name: "The Greek Pizza" },
  { month: "Jun", revenue: 2563.75, category: "Classic", sales: 189, pizza_name: "The Hawaiian Pizza" },
  { month: "Jun", revenue: 2247.5, category: "Classic", sales: 127, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Jun", revenue: 2291.5, category: "Classic", sales: 143, pizza_name: "The Napolitana Pizza" },
  { month: "Jun", revenue: 2055.25, category: "Classic", sales: 162, pizza_name: "The Pepperoni Pizza" },
  { month: "Jun", revenue: 1786, category: "Classic", sales: 127, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Jun", revenue: 3377.5, category: "Chicken", sales: 194, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Jun", revenue: 3870.5, category: "Chicken", sales: 222, pizza_name: "The California Chicken Pizza" },
  { month: "Jun", revenue: 1410.25, category: "Chicken", sales: 83, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Jun", revenue: 1339.25, category: "Chicken", sales: 79, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Jun", revenue: 2584, category: "Chicken", sales: 144, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Jun", revenue: 3505, category: "Chicken", sales: 188, pizza_name: "The Thai Chicken Pizza" },
  { month: "Jun", revenue: 946, category: "Supreme", sales: 40, pizza_name: "The Brie Carre Pizza" },
  { month: "Jun", revenue: 1526.5, category: "Supreme", sales: 90, pizza_name: "The Calabrese Pizza" },
  { month: "Jun", revenue: 2958.75, category: "Supreme", sales: 171, pizza_name: "The Italian Supreme Pizza" },
  { month: "Jun", revenue: 2266.5, category: "Supreme", sales: 127, pizza_name: "The Pepper Salami Pizza" },
  { month: "Jun", revenue: 1876.75, category: "Supreme", sales: 111, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Jun", revenue: 2653.75, category: "Supreme", sales: 167, pizza_name: "The Sicilian Pizza" },
  { month: "Jun", revenue: 1526.5, category: "Supreme", sales: 85, pizza_name: "The Soppressata Pizza" },
  { month: "Jun", revenue: 2985.75, category: "Supreme", sales: 165, pizza_name: "The Spicy Italian Pizza" },
  { month: "Jun", revenue: 1356.75, category: "Supreme", sales: 84, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Jun", revenue: 2294, category: "Veggie", sales: 124, pizza_name: "The Five Cheese Pizza" },
  { month: "Jun", revenue: 2515.8, category: "Veggie", sales: 148, pizza_name: "The Four Cheese Pizza" },
  { month: "Jun", revenue: 1230.5, category: "Veggie", sales: 87, pizza_name: "The Green Garden Pizza" },
  { month: "Jun", revenue: 1184.75, category: "Veggie", sales: 72, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Jun", revenue: 1214.75, category: "Veggie", sales: 75, pizza_name: "The Mediterranean Pizza" },
  { month: "Jun", revenue: 2230.75, category: "Veggie", sales: 122, pizza_name: "The Mexicana Pizza" },
  { month: "Jun", revenue: 1881, category: "Veggie", sales: 117, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Jun", revenue: 1485.5, category: "Veggie", sales: 90, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Jun", revenue: 1973.5, category: "Veggie", sales: 123, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Jul", revenue: 2220, category: "Classic", sales: 185, pizza_name: "The Big Meat Pizza" },
  { month: "Jul", revenue: 3554.5, category: "Classic", sales: 227, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Jul", revenue: 2425, category: "Classic", sales: 120, pizza_name: "The Greek Pizza" },
  { month: "Jul", revenue: 2620.25, category: "Classic", sales: 195, pizza_name: "The Hawaiian Pizza" },
  { month: "Jul", revenue: 2301.5, category: "Classic", sales: 133, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Jul", revenue: 2023.5, category: "Classic", sales: 123, pizza_name: "The Napolitana Pizza" },
  { month: "Jul", revenue: 2819.25, category: "Classic", sales: 224, pizza_name: "The Pepperoni Pizza" },
  { month: "Jul", revenue: 1689, category: "Classic", sales: 124, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Jul", revenue: 3784.25, category: "Chicken", sales: 219, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Jul", revenue: 3252.25, category: "Chicken", sales: 187, pizza_name: "The California Chicken Pizza" },
  { month: "Jul", revenue: 1222.75, category: "Chicken", sales: 73, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Jul", revenue: 1427.75, category: "Chicken", sales: 85, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Jul", revenue: 3241.5, category: "Chicken", sales: 178, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Jul", revenue: 4073.75, category: "Chicken", sales: 221, pizza_name: "The Thai Chicken Pizza" },
  { month: "Jul", revenue: 1040.6, category: "Supreme", sales: 44, pizza_name: "The Brie Carre Pizza" },
  { month: "Jul", revenue: 1428.75, category: "Supreme", sales: 83, pizza_name: "The Calabrese Pizza" },
  { month: "Jul", revenue: 2540.5, category: "Supreme", sales: 146, pizza_name: "The Italian Supreme Pizza" },
  { month: "Jul", revenue: 2213.5, category: "Supreme", sales: 124, pizza_name: "The Pepper Salami Pizza" },
  { month: "Jul", revenue: 2211.75, category: "Supreme", sales: 132, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Jul", revenue: 2473.75, category: "Supreme", sales: 151, pizza_name: "The Sicilian Pizza" },
  { month: "Jul", revenue: 1476, category: "Supreme", sales: 85, pizza_name: "The Soppressata Pizza" },
  { month: "Jul", revenue: 3459, category: "Supreme", sales: 193, pizza_name: "The Spicy Italian Pizza" },
  { month: "Jul", revenue: 1373, category: "Supreme", sales: 83, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Jul", revenue: 2571.5, category: "Veggie", sales: 139, pizza_name: "The Five Cheese Pizza" },
  { month: "Jul", revenue: 2770.3, category: "Veggie", sales: 162, pizza_name: "The Four Cheese Pizza" },
  { month: "Jul", revenue: 1426.5, category: "Veggie", sales: 101, pizza_name: "The Green Garden Pizza" },
  { month: "Jul", revenue: 1202, category: "Veggie", sales: 72, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Jul", revenue: 1453.25, category: "Veggie", sales: 87, pizza_name: "The Mediterranean Pizza" },
  { month: "Jul", revenue: 2643.25, category: "Veggie", sales: 148, pizza_name: "The Mexicana Pizza" },
  { month: "Jul", revenue: 2059, category: "Veggie", sales: 127, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Jul", revenue: 1261.75, category: "Veggie", sales: 78, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Jul", revenue: 2298.25, category: "Veggie", sales: 143, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Aug", revenue: 1920, category: "Classic", sales: 160, pizza_name: "The Big Meat Pizza" },
  { month: "Aug", revenue: 3187, category: "Classic", sales: 208, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Aug", revenue: 2244.4, category: "Classic", sales: 112, pizza_name: "The Greek Pizza" },
  { month: "Aug", revenue: 2678.75, category: "Classic", sales: 201, pizza_name: "The Hawaiian Pizza" },
  { month: "Aug", revenue: 2084.5, category: "Classic", sales: 117, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Aug", revenue: 2277.5, category: "Classic", sales: 139, pizza_name: "The Napolitana Pizza" },
  { month: "Aug", revenue: 2637.75, category: "Classic", sales: 213, pizza_name: "The Pepperoni Pizza" },
  { month: "Aug", revenue: 1792, category: "Classic", sales: 133, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Aug", revenue: 3300.25, category: "Chicken", sales: 187, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Aug", revenue: 3977.25, category: "Chicken", sales: 231, pizza_name: "The California Chicken Pizza" },
  { month: "Aug", revenue: 1402.25, category: "Chicken", sales: 83, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Aug", revenue: 1380.75, category: "Chicken", sales: 81, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Aug", revenue: 3019.5, category: "Chicken", sales: 170, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Aug", revenue: 3272.5, category: "Chicken", sales: 182, pizza_name: "The Thai Chicken Pizza" },
  { month: "Aug", revenue: 1016.95, category: "Supreme", sales: 43, pizza_name: "The Brie Carre Pizza" },
  { month: "Aug", revenue: 1262.25, category: "Supreme", sales: 73, pizza_name: "The Calabrese Pizza" },
  { month: "Aug", revenue: 3002.5, category: "Supreme", sales: 167, pizza_name: "The Italian Supreme Pizza" },
  { month: "Aug", revenue: 1894.25, category: "Supreme", sales: 109, pizza_name: "The Pepper Salami Pizza" },
  { month: "Aug", revenue: 1956, category: "Supreme", sales: 121, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Aug", revenue: 2548, category: "Supreme", sales: 160, pizza_name: "The Sicilian Pizza" },
  { month: "Aug", revenue: 1335, category: "Supreme", sales: 79, pizza_name: "The Soppressata Pizza" },
  { month: "Aug", revenue: 2795.5, category: "Supreme", sales: 155, pizza_name: "The Spicy Italian Pizza" },
  { month: "Aug", revenue: 1283, category: "Supreme", sales: 84, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Aug", revenue: 2090.5, category: "Veggie", sales: 113, pizza_name: "The Five Cheese Pizza" },
  { month: "Aug", revenue: 2344.65, category: "Veggie", sales: 139, pizza_name: "The Four Cheese Pizza" },
  { month: "Aug", revenue: 1150, category: "Veggie", sales: 81, pizza_name: "The Green Garden Pizza" },
  { month: "Aug", revenue: 1295.5, category: "Veggie", sales: 78, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Aug", revenue: 1276.75, category: "Veggie", sales: 77, pizza_name: "The Mediterranean Pizza" },
  { month: "Aug", revenue: 2234, category: "Veggie", sales: 124, pizza_name: "The Mexicana Pizza" },
  { month: "Aug", revenue: 2319, category: "Veggie", sales: 140, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Aug", revenue: 1377, category: "Veggie", sales: 86, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Aug", revenue: 1923, category: "Veggie", sales: 122, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Sep", revenue: 1704, category: "Classic", sales: 142, pizza_name: "The Big Meat Pizza" },
  { month: "Sep", revenue: 3257.5, category: "Classic", sales: 209, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Sep", revenue: 2134.35, category: "Classic", sales: 107, pizza_name: "The Greek Pizza" },
  { month: "Sep", revenue: 2616.25, category: "Classic", sales: 196, pizza_name: "The Hawaiian Pizza" },
  { month: "Sep", revenue: 1981, category: "Classic", sales: 110, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Sep", revenue: 1986.5, category: "Classic", sales: 119, pizza_name: "The Napolitana Pizza" },
  { month: "Sep", revenue: 2466.75, category: "Classic", sales: 198, pizza_name: "The Pepperoni Pizza" },
  { month: "Sep", revenue: 1686.5, category: "Classic", sales: 121, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Sep", revenue: 3380, category: "Chicken", sales: 192, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Sep", revenue: 3088.75, category: "Chicken", sales: 177, pizza_name: "The California Chicken Pizza" },
  { month: "Sep", revenue: 1400.75, category: "Chicken", sales: 81, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Sep", revenue: 1483, category: "Chicken", sales: 84, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Sep", revenue: 2950.25, category: "Chicken", sales: 163, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Sep", revenue: 3736.25, category: "Chicken", sales: 203, pizza_name: "The Thai Chicken Pizza" },
  { month: "Sep", revenue: 1158.85, category: "Supreme", sales: 49, pizza_name: "The Brie Carre Pizza" },
  { month: "Sep", revenue: 1104.5, category: "Supreme", sales: 66, pizza_name: "The Calabrese Pizza" },
  { month: "Sep", revenue: 2488.75, category: "Supreme", sales: 137, pizza_name: "The Italian Supreme Pizza" },
  { month: "Sep", revenue: 1816.25, category: "Supreme", sales: 102, pizza_name: "The Pepper Salami Pizza" },
  { month: "Sep", revenue: 1871.25, category: "Supreme", sales: 113, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Sep", revenue: 2260, category: "Supreme", sales: 144, pizza_name: "The Sicilian Pizza" },
  { month: "Sep", revenue: 1107.25, category: "Supreme", sales: 65, pizza_name: "The Soppressata Pizza" },
  { month: "Sep", revenue: 2372.5, category: "Supreme", sales: 130, pizza_name: "The Spicy Italian Pizza" },
  { month: "Sep", revenue: 1116.25, category: "Supreme", sales: 71, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Sep", revenue: 2127.5, category: "Veggie", sales: 115, pizza_name: "The Five Cheese Pizza" },
  { month: "Sep", revenue: 2481.85, category: "Veggie", sales: 147, pizza_name: "The Four Cheese Pizza" },
  { month: "Sep", revenue: 1254, category: "Veggie", sales: 91, pizza_name: "The Green Garden Pizza" },
  { month: "Sep", revenue: 1169, category: "Veggie", sales: 72, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Sep", revenue: 1268.25, category: "Veggie", sales: 76, pizza_name: "The Mediterranean Pizza" },
  { month: "Sep", revenue: 1807, category: "Veggie", sales: 102, pizza_name: "The Mexicana Pizza" },
  { month: "Sep", revenue: 1756, category: "Veggie", sales: 111, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Sep", revenue: 1409.25, category: "Veggie", sales: 88, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Sep", revenue: 1739.75, category: "Veggie", sales: 109, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Okt", revenue: 1812, category: "Classic", sales: 151, pizza_name: "The Big Meat Pizza" },
  { month: "Okt", revenue: 3075.5, category: "Classic", sales: 196, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Okt", revenue: 2127.9, category: "Classic", sales: 106, pizza_name: "The Greek Pizza" },
  { month: "Okt", revenue: 2514.75, category: "Classic", sales: 188, pizza_name: "The Hawaiian Pizza" },
  { month: "Okt", revenue: 1813, category: "Classic", sales: 106, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Okt", revenue: 2121, category: "Classic", sales: 130, pizza_name: "The Napolitana Pizza" },
  { month: "Okt", revenue: 2471, category: "Classic", sales: 199, pizza_name: "The Pepperoni Pizza" },
  { month: "Okt", revenue: 1474, category: "Classic", sales: 105, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Okt", revenue: 2946, category: "Chicken", sales: 168, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Okt", revenue: 2833.5, category: "Chicken", sales: 162, pizza_name: "The California Chicken Pizza" },
  { month: "Okt", revenue: 1364, category: "Chicken", sales: 80, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Okt", revenue: 1254, category: "Chicken", sales: 72, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Okt", revenue: 2891.25, category: "Chicken", sales: 159, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Okt", revenue: 3503.25, category: "Chicken", sales: 191, pizza_name: "The Thai Chicken Pizza" },
  { month: "Okt", revenue: 804.1, category: "Supreme", sales: 34, pizza_name: "The Brie Carre Pizza" },
  { month: "Okt", revenue: 1372.25, category: "Supreme", sales: 81, pizza_name: "The Calabrese Pizza" },
  { month: "Okt", revenue: 2446.5, category: "Supreme", sales: 139, pizza_name: "The Italian Supreme Pizza" },
  { month: "Okt", revenue: 2238.25, category: "Supreme", sales: 127, pizza_name: "The Pepper Salami Pizza" },
  { month: "Okt", revenue: 2333.25, category: "Supreme", sales: 136, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Okt", revenue: 2678, category: "Supreme", sales: 168, pizza_name: "The Sicilian Pizza" },
  { month: "Okt", revenue: 1488.5, category: "Supreme", sales: 90, pizza_name: "The Soppressata Pizza" },
  { month: "Okt", revenue: 2707.25, category: "Supreme", sales: 151, pizza_name: "The Spicy Italian Pizza" },
  { month: "Okt", revenue: 1207, category: "Supreme", sales: 72, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Okt", revenue: 2090.5, category: "Veggie", sales: 113, pizza_name: "The Five Cheese Pizza" },
  { month: "Okt", revenue: 2870.35, category: "Veggie", sales: 169, pizza_name: "The Four Cheese Pizza" },
  { month: "Okt", revenue: 1181.5, category: "Veggie", sales: 85, pizza_name: "The Green Garden Pizza" },
  { month: "Okt", revenue: 1337.5, category: "Veggie", sales: 82, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Okt", revenue: 1073.75, category: "Veggie", sales: 65, pizza_name: "The Mediterranean Pizza" },
  { month: "Okt", revenue: 2024.25, category: "Veggie", sales: 113, pizza_name: "The Mexicana Pizza" },
  { month: "Okt", revenue: 1435, category: "Veggie", sales: 88, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Okt", revenue: 953.75, category: "Veggie", sales: 60, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Okt", revenue: 1584.75, category: "Veggie", sales: 97, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Nov", revenue: 2088, category: "Classic", sales: 174, pizza_name: "The Big Meat Pizza" },
  { month: "Nov", revenue: 3379.5, category: "Classic", sales: 218, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Nov", revenue: 2599.85, category: "Classic", sales: 133, pizza_name: "The Greek Pizza" },
  { month: "Nov", revenue: 2952.75, category: "Classic", sales: 227, pizza_name: "The Hawaiian Pizza" },
  { month: "Nov", revenue: 1949.5, category: "Classic", sales: 111, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Nov", revenue: 1953.5, category: "Classic", sales: 115, pizza_name: "The Napolitana Pizza" },
  { month: "Nov", revenue: 2428, category: "Classic", sales: 196, pizza_name: "The Pepperoni Pizza" },
  { month: "Nov", revenue: 1234.5, category: "Classic", sales: 88, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Nov", revenue: 3881.75, category: "Chicken", sales: 221, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Nov", revenue: 3692.75, category: "Chicken", sales: 209, pizza_name: "The California Chicken Pizza" },
  { month: "Nov", revenue: 1625.75, category: "Chicken", sales: 93, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Nov", revenue: 1401.5, category: "Chicken", sales: 82, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Nov", revenue: 3022, category: "Chicken", sales: 168, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Nov", revenue: 3776, category: "Chicken", sales: 208, pizza_name: "The Thai Chicken Pizza" },
  { month: "Nov", revenue: 993.3, category: "Supreme", sales: 42, pizza_name: "The Brie Carre Pizza" },
  { month: "Nov", revenue: 1595.5, category: "Supreme", sales: 94, pizza_name: "The Calabrese Pizza" },
  { month: "Nov", revenue: 3051, category: "Supreme", sales: 172, pizza_name: "The Italian Supreme Pizza" },
  { month: "Nov", revenue: 2227, category: "Supreme", sales: 128, pizza_name: "The Pepper Salami Pizza" },
  { month: "Nov", revenue: 2059.75, category: "Supreme", sales: 124, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Nov", revenue: 2896.5, category: "Supreme", sales: 178, pizza_name: "The Sicilian Pizza" },
  { month: "Nov", revenue: 1243.75, category: "Supreme", sales: 72, pizza_name: "The Soppressata Pizza" },
  { month: "Nov", revenue: 2999.5, category: "Supreme", sales: 166, pizza_name: "The Spicy Italian Pizza" },
  { month: "Nov", revenue: 1136.5, category: "Supreme", sales: 74, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Nov", revenue: 2016.5, category: "Veggie", sales: 109, pizza_name: "The Five Cheese Pizza" },
  { month: "Nov", revenue: 2536.95, category: "Veggie", sales: 149, pizza_name: "The Four Cheese Pizza" },
  { month: "Nov", revenue: 836.5, category: "Veggie", sales: 63, pizza_name: "The Green Garden Pizza" },
  { month: "Nov", revenue: 1170, category: "Veggie", sales: 72, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Nov", revenue: 1432.25, category: "Veggie", sales: 87, pizza_name: "The Mediterranean Pizza" },
  { month: "Nov", revenue: 2872.5, category: "Veggie", sales: 157, pizza_name: "The Mexicana Pizza" },
  { month: "Nov", revenue: 1925.25, category: "Veggie", sales: 119, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Nov", revenue: 1481, category: "Veggie", sales: 95, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Nov", revenue: 1936.25, category: "Veggie", sales: 122, pizza_name: "The Vegetables + Vegetables Pizza" },
  { month: "Dec", revenue: 1884, category: "Classic", sales: 157, pizza_name: "The Big Meat Pizza" },
  { month: "Dec", revenue: 3096.5, category: "Classic", sales: 197, pizza_name: "The Classic Deluxe Pizza" },
  { month: "Dec", revenue: 2109.45, category: "Classic", sales: 110, pizza_name: "The Greek Pizza" },
  { month: "Dec", revenue: 2816.75, category: "Classic", sales: 209, pizza_name: "The Hawaiian Pizza" },
  { month: "Dec", revenue: 2122, category: "Classic", sales: 122, pizza_name: "The Italian Capocollo Pizza" },
  { month: "Dec", revenue: 1666.5, category: "Classic", sales: 103, pizza_name: "The Napolitana Pizza" },
  { month: "Dec", revenue: 2293, category: "Classic", sales: 183, pizza_name: "The Pepperoni Pizza" },
  { month: "Dec", revenue: 1414.5, category: "Classic", sales: 101, pizza_name: "The Pepperoni, Mushroom, and Peppers Pizza" },
  { month: "Dec", revenue: 3120, category: "Chicken", sales: 176, pizza_name: "The Barbecue Chicken Pizza" },
  { month: "Dec", revenue: 3575.25, category: "Chicken", sales: 207, pizza_name: "The California Chicken Pizza" },
  { month: "Dec", revenue: 1272.25, category: "Chicken", sales: 75, pizza_name: "The Chicken Alfredo Pizza" },
  { month: "Dec", revenue: 1373.5, category: "Chicken", sales: 82, pizza_name: "The Chicken Pesto Pizza" },
  { month: "Dec", revenue: 2585.75, category: "Chicken", sales: 141, pizza_name: "The Southwest Chicken Pizza" },
  { month: "Dec", revenue: 3813, category: "Chicken", sales: 204, pizza_name: "The Thai Chicken Pizza" },
  { month: "Dec", revenue: 827.75, category: "Supreme", sales: 35, pizza_name: "The Brie Carre Pizza" },
  { month: "Dec", revenue: 1144.25, category: "Supreme", sales: 65, pizza_name: "The Calabrese Pizza" },
  { month: "Dec", revenue: 2592, category: "Supreme", sales: 143, pizza_name: "The Italian Supreme Pizza" },
  { month: "Dec", revenue: 2065.5, category: "Supreme", sales: 121, pizza_name: "The Pepper Salami Pizza" },
  { month: "Dec", revenue: 1847.75, category: "Supreme", sales: 113, pizza_name: "The Prosciutto and Arugula Pizza" },
  { month: "Dec", revenue: 2571.75, category: "Supreme", sales: 159, pizza_name: "The Sicilian Pizza" },
  { month: "Dec", revenue: 1157.5, category: "Supreme", sales: 71, pizza_name: "The Soppressata Pizza" },
  { month: "Dec", revenue: 2708.75, category: "Supreme", sales: 153, pizza_name: "The Spicy Italian Pizza" },
  { month: "Dec", revenue: 1173.25, category: "Supreme", sales: 73, pizza_name: "The Spinach Supreme Pizza" },
  { month: "Dec", revenue: 1646.5, category: "Veggie", sales: 89, pizza_name: "The Five Cheese Pizza" },
  { month: "Dec", revenue: 2731.2, category: "Veggie", sales: 160, pizza_name: "The Four Cheese Pizza" },
  { month: "Dec", revenue: 918, category: "Veggie", sales: 65, pizza_name: "The Green Garden Pizza" },
  { month: "Dec", revenue: 1383.25, category: "Veggie", sales: 85, pizza_name: "The Italian Vegetables Pizza" },
  { month: "Dec", revenue: 1363.5, category: "Veggie", sales: 85, pizza_name: "The Mediterranean Pizza" },
  { month: "Dec", revenue: 2030.75, category: "Veggie", sales: 115, pizza_name: "The Mexicana Pizza" },
  { month: "Dec", revenue: 1897.25, category: "Veggie", sales: 116, pizza_name: "The Spinach and Feta Pizza" },
  { month: "Dec", revenue: 1169.25, category: "Veggie", sales: 75, pizza_name: "The Spinach Pesto Pizza" },
  { month: "Dec", revenue: 2330.5, category: "Veggie", sales: 145, pizza_name: "The Vegetables + Vegetables Pizza" },
];

const monthOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun","Jul", "Aug", "Sep", "Okt", "Nov", "Dec"];

const revenueCtx = document.getElementById("revenueChart").getContext("2d");
const categoryCtx = document.getElementById("categoryChart").getContext("2d");
const salesCtx = document.getElementById("salesChart").getContext("2d");

let revenueChart, categoryChart, salesChart;


// PAGINATION VARIABLES
let currentPage = 1;
const rowsPerPage = 5;
let paginatedData = [];
let filteredGlobal = pizzaData;


//  CHART RENDERING
function renderCharts(filteredData) {
  if (revenueChart) revenueChart.destroy();
  if (categoryChart) categoryChart.destroy();
  if (salesChart) salesChart.destroy();

  const months = [...new Set(filteredData.map(d => d.month))];
  const revenues = months.map(m =>
    filteredData.filter(d => d.month === m).reduce((sum, it) => sum + it.revenue, 0)
  );

  revenueChart = new Chart(revenueCtx, {
    type: "line",
    data: {
      labels: months,
      datasets: [{
        label: "Total Revenue ($)",
        data: revenues,
        borderColor: "#FE5D26",
        borderWidth: 1,
        backgroundColor: "rgba(193, 219, 179, 0.5)",
        tension: 0.25,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: "#000",
            font: { size: 11, weight: "normal" }
          }
        }
      },

      scales: {
        x: {
          ticks: { color: "#000", font: { size: 10 } }
        },
        y: {
          ticks: { color: "#000", font: { size: 10 } }
        }
      }
    }
  });

  const categories = [...new Set(filteredData.map(d => d.category))];
  const categorySales = categories.map(c =>
    filteredData.filter(d => d.category === c).reduce((sum, it) => sum + it.sales, 0)
  );

  categoryChart = new Chart(categoryCtx, {
    type: "bar",
    data: {
      labels: categories,
      datasets: [{
        label: "Total Sales (pcs)",
        data: categorySales,
        backgroundColor: "#C1DBB3",
        borderColor: "#FE5D26", 
        borderWidth: 1 
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#000",
            font: { size: 11, weight: "normal" }
          }
        }
      },

      scales: {
        x: {
          ticks: { color: "#000", font: { size: 10 } }
        },
        y: {
          ticks: { color: "#000", font: { size: 10 } }
        }
      }
    }
  });

  const pizzaMap = {};
  filteredData.forEach(d => {
    pizzaMap[d.pizza_name] = (pizzaMap[d.pizza_name] || 0) + d.sales;
  });

  salesChart = new Chart(salesCtx, {
    type: "bar",
    data: {
      labels: Object.keys(pizzaMap),
      datasets: [{
        label: "Quantity Sold",
        data: Object.values(pizzaMap),
        backgroundColor: "#C1DBB3",
        borderColor: "#FE5D26",
        borderWidth: 1 
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,

      plugins: {
        legend: {
          labels: {
            color: "#000",
            font: { size: 11, weight: "normal" }
          }
        }
      },

      scales: {
        x: {
          ticks: { color: "#000", font: { size: 10 } }
        },
        y: {
          ticks: { color: "#000", font: { size: 10 } }
        }
      }
    }
  });
}


//  RENDER TABLE WITH PAGINATION
function prepareTableData(filteredData) {
  const summary = {};

  filteredData.forEach(item => {
    if (!summary[item.pizza_name]) {
      summary[item.pizza_name] = { revenue: 0, sales: 0 };
    }
    summary[item.pizza_name].revenue += item.revenue;
    summary[item.pizza_name].sales += item.sales;
  });

  // UBAH OBJECT KE ARRAY + SORT DESC BY SALES
  paginatedData = Object.keys(summary)
    .map(name => ({
      pizza_name: name,
      revenue: summary[name].revenue,
      sales: summary[name].sales
    }))
    .sort((a, b) => b.sales - a.sales); // sorting DESC
}

function renderTablePage() {
  const tableBody = document.querySelector("#pizzaTable tbody");
  tableBody.innerHTML = "";

  const start = (currentPage - 1) * rowsPerPage;
  const end = start + rowsPerPage;

  const pageData = paginatedData.slice(start, end);

  pageData.forEach(item => {
    const row = `
      <tr>
        <td>${item.pizza_name}</td>
        <td>${item.sales}</td>
        <td>$${item.revenue.toLocaleString()}</td>
      </tr>
    `;
    tableBody.insertAdjacentHTML("beforeend", row);
  });

  document.getElementById("pageIndicator").innerText =
    `Page ${currentPage} of ${Math.ceil(paginatedData.length / rowsPerPage)}`;
}


//next dan prev
function nextPage() {
  if (currentPage * rowsPerPage < paginatedData.length) {
    currentPage++;
    renderTablePage();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderTablePage();
  }
}


//  FILTER HANDLER
function applyFilters() {
  const start = document.getElementById("startMonth").value;
  const end = document.getElementById("endMonth").value;
  const category = document.getElementById("categoryFilter").value;

  const startIndex = start ? monthOrder.indexOf(start) : 0;
  const endIndex = end ? monthOrder.indexOf(end) : monthOrder.length - 1;

  const filtered = pizzaData.filter(d => {
    const mIndex = monthOrder.indexOf(d.month);
    const inRange = mIndex >= startIndex && mIndex <= endIndex;
    const categoryMatch = category === "all" || d.category === category;
    return inRange && categoryMatch;
  });

  filteredGlobal = filtered;
  updateKPIs(filtered);


  renderCharts(filtered);
  prepareTableData(filtered);
  currentPage = 1;
  renderTablePage();
}

function resetFilters() {
  document.getElementById("startMonth").value = "";
  document.getElementById("endMonth").value = "";
  document.getElementById("categoryFilter").value = "all";

  filteredGlobal = pizzaData;
  updateKPIs(pizzaData);


  renderCharts(pizzaData);
  prepareTableData(pizzaData);
  currentPage = 1;
  renderTablePage();
}

document.getElementById("applyFilter").addEventListener("click", applyFilters);
document.getElementById("resetFilter").addEventListener("click", resetFilters);
document.getElementById("nextPage").addEventListener("click", nextPage);
document.getElementById("prevPage").addEventListener("click", prevPage);

function updateKPIs(filtered) {
  const totalRevenue = filtered.reduce((sum, d) => sum + d.revenue, 0);
  const totalSales = filtered.reduce((sum, d) => sum + d.sales, 0);
  const totalOrders = filtered.length;

  // best seller
  const map = {};
  filtered.forEach(d => {
    map[d.pizza_name] = (map[d.pizza_name] || 0) + d.sales;
  });

  let bestPizza = "-";
  if (Object.keys(map).length > 0) {
    bestPizza = Object.keys(map).reduce((a, b) => map[a] > map[b] ? a : b);
  }

  document.getElementById("kpiRevenue").textContent = "$" + totalRevenue.toLocaleString();
  document.getElementById("kpiSales").textContent = totalSales + " pcs";
  document.getElementById("kpiOrders").textContent = totalOrders + " orders";
  document.getElementById("kpiBest").textContent = bestPizza;
}

const items = Array.from(document.querySelectorAll('.carousel-item'));
let index = 0;

const prevBtn = document.querySelector('.carousel-controls .prev');
const nextBtn = document.querySelector('.carousel-controls .next');

function isMobile() {
    return window.matchMedia("(max-width: 700px)").matches;
}

function render() {
    items.forEach(item => {
        item.classList.remove("slot-left", "slot-mid", "slot-right", "slot-mobile-active");
    });

    if (isMobile()) {
        items[index].classList.add("slot-mobile-active");
    } else {
        const left = (index - 1 + items.length) % items.length;
        const mid = index % items.length;
        const right = (index + 1) % items.length;

        items[left].classList.add("slot-left");
        items[mid].classList.add("slot-mid");
        items[right].classList.add("slot-right");
    }
}

// Tombol NEXT
nextBtn.onclick = () => {
    index = (index + 1) % items.length;
    render();
};

// Tombol PREV
prevBtn.onclick = () => {
    index = (index - 1 + items.length) % items.length;
    render();
};

render();

// Auto slide
setInterval(() => {
    index = (index + 1) % items.length;
    render();
}, 4000);

window.addEventListener('resize', render);



// Initial load
renderCharts(pizzaData);
prepareTableData(pizzaData);
renderTablePage();
updateKPIs(pizzaData);

