package com.company.inventory.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class ProductResponse {

    private Long id;
    private String name;
    private String sku;
    private String description;
    private String categoryName;
    private BigDecimal price;
    private Integer quantity;
    private Integer reorderLevel;
    private String imageUrl;
    private boolean lowStock;
}
