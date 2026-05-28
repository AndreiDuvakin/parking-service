namespace Parking.Domain.DTO
{
    public class CarGetDto
    {
        public int Id { get; set; }

        public string Number { get; set; }

        public int ColorId { get; set; }

        public string ColorName { get; set; } // Добавляем поле для имени цвета

        public int OwnerId { get; set; }

        public string OwnerFirstName { get; set; } // Добавляем поля для данных владельца
        public string OwnerLastName { get; set; }
        public string OwnerPhone { get; set; }

        public int ModelId { get; set; }

        public string ModelName { get; set; } // Добавляем поле для имени модели
        public int ModelYear { get; set; } // Добавляем поле для года модели
        public bool IsElectric { get; set; } // Добавляем поле для типа модели

        public List<int> OrderIds { get; set; } // Поле для хранения идентификаторов заказов
        public string MarkName { get; set; }
        public CarGetDto()
        {
            OrderIds = new List<int>();
        }
    }
    public class SimpleCarDto
    {
        public string Number { get; set; }
        public int ColorId { get; set; }
        public int OwnerId { get; set; }
        public int ModelId { get; set; }
    }
    public class CarCreateDto : SimpleCarDto;
    public class UpdateCarDto : SimpleCarDto;

}