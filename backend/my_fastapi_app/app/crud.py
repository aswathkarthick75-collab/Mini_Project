from typing import List
from .models import Item
from .schemas import ItemCreate

_items: List[Item] = []
_next_id = 1


def create_item(item: ItemCreate) -> Item:
    global _next_id
    new = Item(id=_next_id, name=item.name, description=item.description)
    _items.append(new)
    _next_id += 1
    return new


def list_items() -> List[Item]:
    return _items
