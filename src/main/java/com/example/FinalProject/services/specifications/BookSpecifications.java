package com.example.FinalProject.services.specifications;

import com.example.FinalProject.entity.model.BookItem;
import com.example.FinalProject.entity.model.Condition;
import org.springframework.data.jpa.domain.Specification;

public class BookSpecifications {

    public static Specification<BookItem> hasAuthor(String author) {
        return (root, query, criteriaBuilder) ->
                author == null ? null : criteriaBuilder.equal(root.get("author"), author);
    }

    public static Specification<BookItem> hasName(String name) {
        return (root, query, criteriaBuilder) ->
                name == null ? null : criteriaBuilder.equal(root.get("title"), name);
    }

    public static Specification<BookItem> hasCondition(Condition condition) {
        return  (root, query, criteriaBuilder) ->
                condition == null ? null : criteriaBuilder.equal(root.get("condition"), condition);
    }

    public static Specification<BookItem> hasMaxYear(Integer maxYear) {
        return (root, query, criteriaBuilder) ->
                maxYear == null ? null : criteriaBuilder.lessThanOrEqualTo(root.get("yearReleased"), maxYear);
    }

    public static Specification<BookItem> hasMinYear(Integer minYear) {
        return (root, query, criteriaBuilder) ->
                minYear == null ? null : criteriaBuilder.greaterThanOrEqualTo(root.get("yearReleased"), minYear);
    }
    public static Specification<BookItem> hasUserId(Long userId) {
        return (root, query, criteriaBuilder) ->
                userId == null ? null : criteriaBuilder.equal(root.get("userId"), userId);
    }
}
