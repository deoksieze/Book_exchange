package com.example.FinalProject.services.interfaces;

import com.example.FinalProject.entity.model.BookItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

public interface BookRepository extends JpaRepository<BookItem, Long>, JpaSpecificationExecutor<BookItem> {


}
