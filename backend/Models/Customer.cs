using System.Collections.Generic;

using System.Text.Json.Serialization;

namespace RestaurantOrderAPI.Models
{
    public class Customer
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }
        [JsonPropertyName("name")]
        public string Name { get; set; }
        [JsonPropertyName("email")]
        public string Email { get; set; }
        [JsonPropertyName("phone")]
        public string Phone { get; set; }
        
        [JsonPropertyName("orders")]
        public ICollection<Order> Orders { get; set; } = new List<Order>();
    }
}
