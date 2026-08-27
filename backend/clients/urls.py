from rest_framework.routers import DefaultRouter
from .views import ClientViewSet, TaskViewSet


router = DefaultRouter()

router.register(
    "clients",
    ClientViewSet
)

router.register(
    "tasks",
    TaskViewSet
)

urlpatterns = router.urls
