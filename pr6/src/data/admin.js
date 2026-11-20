 export const initialBookings = [
  { 
    id: 1, 
    client: 'Артем Соколов', 
    car: 'Toyota Camry (2019)', 
    service: 'Диагностика тормозов', 
    datetime: 'Ср, 17 июня, 09:30', 
    mechanic: 'gromov', 
    status: 'confirmed' 
  },
  { 
    id: 2, 
    client: 'Елена Новикова', 
    car: 'Honda Civic (2018)', 
    service: 'Замена масла и фильтра', 
    datetime: 'Ср, 17 июня, 11:00', 
    mechanic: 'zaitsev', 
    status: 'pending' 
  },
  { 
    id: 3, 
    client: 'Андрей Попов', 
    car: 'Renault Logan (2020)', 
    service: 'Лазерная регулировка колес', 
    datetime: 'Чт, 18 июня, 13:30', 
    mechanic: 'frolov', 
    status: 'confirmed' 
  },
  { 
    id: 4, 
    client: 'Мария Иванова', 
    car: 'BMW X5 (2021)', 
    service: 'Замена аккумулятора', 
    datetime: 'Пт, 19 июня, 10:00', 
    mechanic: 'gromov', 
    status: 'cancelled' 
  }
];

export const mechanicNames = {
  gromov: 'Виктор Громов',
  zaitsev: 'Роман Зайцев',
  frolov: 'Евгений Фролов'
};