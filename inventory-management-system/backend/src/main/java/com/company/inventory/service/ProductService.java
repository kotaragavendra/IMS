package com.company.inventory.service;

import com.company.inventory.dto.request.ProductRequest;
import com.company.inventory.dto.response.ProductResponse;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface ProductService {

    ProductResponse create(ProductRequest request);

    ProductResponse update(Long id, ProductRequest request);

    void delete(Long id);

    ProductResponse getById(Long id);

    Page<ProductResponse> getAll(String search, Pageable pageable);
}
