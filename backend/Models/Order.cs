using System;
using System.Collections.Generic;

using System.Text.Json.Serialization;

namespace RestaurantOrderAPI.Models
{
    public class Order
    {
        [JsonPropertyName("id")]
        public int Id { get; set; }
        
        [JsonPropertyName("customerId")]
        public int CustomerId { get; set; }
        
        [JsonPropertyName("customer")]
        public Customer? Customer { get; set; }
        
        [JsonPropertyName("orderDate")]
        public DateTime OrderDate { get; set; }
        
        [JsonPropertyName("status")]
        public string Status { get; set; } = "Pending";
        
        [JsonPropertyName("totalAmount")]
        public decimal TotalAmount { get; set; }
        
        [JsonPropertyName("orderItems")]
        public ICollection<OrderItem> OrderItems { get; set; } = new List<OrderItem>();
    }
}
