package com.example.FinalProject.services.specifications;

import com.example.FinalProject.entity.model.Book;
import com.example.FinalProject.entity.model.Condition;
import org.springframework.data.jpa.domain.Specification;

public class BookSpecifications {

    public static Specification<Book> hasAuthor(String author) {
        return (root, query, criteriaBuilder) ->
                author == null ? null : criteriaBuilder.equal(root.get("author"), author);
    }

    public static Specification<Book> hasName(String name) {
        return (root, query, criteriaBuilder) ->
                name == null ? null : criteriaBuilder.equal(root.get("name"), name);
    }

    public static Specification<Book> hasCondition(Condition condition) {
        return  (root, query, criteriaBuilder) ->
                condition == null ? null : criteriaBuilder.equal(root.get("condition"), condition);
    }

    public static Specification<Book> hasMaxYear(Integer maxYear) {
        return (root, query, criteriaBuilder) ->
                maxYear == null ? null : criteriaBuilder.lessThanOrEqualTo(root.get("yearReleased"), maxYear);
    }

    public static Specification<Book> hasMinYear(Integer minYear) {
        return (root, query, criteriaBuilder) ->
                minYear == null ? null : criteriaBuilder.greaterThanOrEqualTo(root.get("yearReleased"), minYear);
    }
}
