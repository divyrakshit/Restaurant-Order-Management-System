using System.Text.Json.Serialization;

namespace RestaurantOrderAPI.Models
{
    public class OrderItem
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }
        
        [JsonPropertyName("orderId")]
        public int OrderId { get; set; }
        
        [JsonPropertyName("menuItemId")]
        public int MenuItemId { get; set; }
        
        [JsonPropertyName("menuItem")]
        public MenuItem? MenuItem { get; set; }
        
        [JsonPropertyName("quantity")]
        public int Quantity { get; set; }
        
        [JsonPropertyName("unitPrice")]
        public decimal UnitPrice { get; set; }
    }
}
